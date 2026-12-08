import { spawn, type ChildProcessWithoutNullStreams } from "node:child_process";
import type { ConnectorConfig, ImageAttachment, ImageMimeType, JsonSchema } from "../../agent-core/src";
import type { ExecutableTool, ToolExecutionOutput } from "./workspace-tools";

type PendingRequest = {
  resolve: (value: unknown) => void;
  reject: (error: Error) => void;
  timer: ReturnType<typeof setTimeout>;
};

type McpToolDescriptor = {
  name: string;
  description?: string;
  inputSchema?: Record<string, unknown>;
};

type McpCallContent = {
  type?: string;
  text?: string;
  data?: string;
  mimeType?: string;
};

export class McpStdioClient {
  private process: ChildProcessWithoutNullStreams | null = null;
  private buffer = "";
  private nextId = 1;
  private readonly pending = new Map<number, PendingRequest>();

  constructor(private readonly config: ConnectorConfig) {}

  async connect(): Promise<void> {
    if (this.process) return;
    this.process = spawn(this.config.command, this.config.args, {
      env: { ...process.env, ...this.config.env },
      stdio: ["pipe", "pipe", "pipe"],
    });

    this.process.stdout.on("data", (chunk: Buffer) => this.handleStdout(chunk.toString("utf8")));
    this.process.on("exit", (code) => {
      const error = new Error(`MCP connector "${this.config.id}" exited (${code ?? "unknown"}).`);
      for (const pending of this.pending.values()) {
        clearTimeout(pending.timer);
        pending.reject(error);
      }
      this.pending.clear();
      this.process = null;
    });

    await this.request("initialize", {
      protocolVersion: "2024-11-05",
      capabilities: {},
      clientInfo: { name: "wzdsh", version: "0.3.0" },
    });
    this.notify("notifications/initialized", {});
  }

  async listTools(): Promise<McpToolDescriptor[]> {
    const result = await this.request("tools/list", {}) as { tools?: McpToolDescriptor[] };
    return Array.isArray(result?.tools) ? result.tools : [];
  }

  async callTool(name: string, args: Record<string, unknown>): Promise<ToolExecutionOutput> {
    const result = await this.request("tools/call", {
      name,
      arguments: args,
    }) as { content?: McpCallContent[]; isError?: boolean };

    const parts = Array.isArray(result?.content) ? result.content : [];
    const texts: string[] = [];
    const images: ImageAttachment[] = [];

    for (const part of parts) {
      if (part.type === "text" && typeof part.text === "string") {
        texts.push(part.text);
      } else if (part.type === "image" && typeof part.data === "string" && isSupportedMime(part.mimeType)) {
        images.push({ mimeType: part.mimeType, base64: part.data, label: name });
      }
    }

    const text = texts.join("\n").trim() || "(MCP tool returned no text)";
    if (result?.isError) {
      throw new Error(text);
    }
    return images.length > 0 ? { text, images } : text;
  }

  async close(): Promise<void> {
    if (!this.process) return;
    const proc = this.process;
    this.process = null;
    proc.kill();
  }

  private notify(method: string, params: Record<string, unknown>): void {
    if (!this.process) return;
    this.process.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", method, params })}\n`);
  }

  private request(method: string, params: Record<string, unknown>): Promise<unknown> {
    if (!this.process) {
      return Promise.reject(new Error(`MCP connector "${this.config.id}" is not connected.`));
    }
    const id = this.nextId++;
    const payload = JSON.stringify({ jsonrpc: "2.0", id, method, params });

    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`MCP connector "${this.config.id}" timed out on ${method}.`));
      }, 30_000);
      this.pending.set(id, { resolve, reject, timer });
      this.process!.stdin.write(`${payload}\n`);
    });
  }

  private handleStdout(chunk: string): void {
    this.buffer += chunk;
    for (;;) {
      const newline = this.buffer.indexOf("\n");
      if (newline === -1) break;
      const line = this.buffer.slice(0, newline).trim();
      this.buffer = this.buffer.slice(newline + 1);
      if (!line) continue;

      let parsed: { id?: number; result?: unknown; error?: { message?: string } };
      try {
        parsed = JSON.parse(line) as { id?: number; result?: unknown; error?: { message?: string } };
      } catch {
        continue;
      }

      if (typeof parsed.id !== "number") continue;
      const entry = this.pending.get(parsed.id);
      if (!entry) continue;
      this.pending.delete(parsed.id);
      clearTimeout(entry.timer);
      if (parsed.error) {
        entry.reject(new Error(parsed.error.message ?? "MCP request failed"));
      } else {
        entry.resolve(parsed.result);
      }
    }
  }
}

export class McpToolManager {
  private readonly clients: McpStdioClient[] = [];

  async loadTools(connectors: ConnectorConfig[]): Promise<{
    tools: ExecutableTool[];
    warnings: string[];
  }> {
    const tools: ExecutableTool[] = [];
    const warnings: string[] = [];

    for (const connector of connectors) {
      if (!connector.enabled) continue;
      const client = new McpStdioClient(connector);
      try {
        await client.connect();
        const remoteTools = await client.listTools();
        this.clients.push(client);
        for (const descriptor of remoteTools) {
          const safeToolName = `mcp_${connector.id}_${descriptor.name.replace(/[^a-zA-Z0-9_-]/g, "_")}`;
          tools.push({
            definition: {
              name: safeToolName,
              description: `[${connector.name}] ${descriptor.description ?? descriptor.name}`,
              approval: connector.approval,
              parameters: normalizeSchema(descriptor.inputSchema),
            },
            summarize: (args) => {
              const preview = JSON.stringify(args);
              return `${connector.id}.${descriptor.name}${preview === "{}" ? "" : ` ${preview.slice(0, 80)}`}`;
            },
            approvalRequest: (args) => ({
              toolName: safeToolName,
              summary: `${connector.name}: ${descriptor.name}`,
              details: `connector: ${connector.name} (${connector.id})\ntool: ${descriptor.name}\nargs: ${JSON.stringify(args, null, 2)}`,
            }),
            execute: (args) => client.callTool(descriptor.name, args),
          });
        }
      } catch (error) {
        await client.close();
        warnings.push(`Connector "${connector.id}" failed to start: ${error instanceof Error ? error.message : String(error)}`);
      }
    }

    return { tools, warnings };
  }

  async dispose(): Promise<void> {
    await Promise.all(this.clients.map((client) => client.close()));
    this.clients.length = 0;
  }
}

function normalizeSchema(raw: Record<string, unknown> | undefined): JsonSchema {
  if (raw && raw.type === "object" && raw.properties && typeof raw.properties === "object") {
    return {
      type: "object",
      properties: raw.properties as Record<string, Record<string, unknown>>,
      required: Array.isArray(raw.required) ? raw.required.filter((item): item is string => typeof item === "string") : undefined,
    };
  }
  return { type: "object", properties: {} };
}

function isSupportedMime(mime: string | undefined): mime is ImageMimeType {
  return mime === "image/png" || mime === "image/jpeg" || mime === "image/webp" || mime === "image/gif";
}

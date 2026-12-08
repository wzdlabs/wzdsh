import { expect, test } from "bun:test";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ModelProfileSchema } from "../packages/agent-core/src";
import {
  AnthropicClient,
  GeminiClient,
  MemorySecretStore,
  OpenAICompatibleClient,
  SkillsAgent,
} from "../packages/agent-runtime/src";
import { createTerminalTheme, renderAgentContent } from "../apps/cli/theme";

test("OpenRouter client sends bearer auth, attribution, tools, and parses tool calls", async () => {
  const credential = { type: "keychain" as const, service: "test", account: "openrouter" };
  const profile = ModelProfileSchema.parse({
    id: "openrouter",
    displayName: "OpenRouter",
    source: "byok",
    transport: "openai-compatible",
    apiStyle: "chat-completions",
    model: "anthropic/claude-sonnet-4.5",
    baseUrl: "https://openrouter.ai/api/v1",
    credential,
  });
  const secrets = new MemorySecretStore();
  await secrets.save(credential, "test-secret");
  const requests: Array<{ url: string; headers: Headers; body: Record<string, unknown> }> = [];
  const fakeFetch = async (request: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    requests.push({
      url: String(request),
      headers: new Headers(init?.headers),
      body: JSON.parse(String(init?.body)) as Record<string, unknown>,
    });
    return Response.json({
      choices: [{
        message: {
          content: null,
          tool_calls: [{
            id: "call_1",
            type: "function",
            function: { name: "list_skills", arguments: "{}" },
          }],
        },
      }],
      usage: { prompt_tokens: 15, completion_tokens: 5, total_tokens: 20 },
    });
  };

  const client = new OpenAICompatibleClient(profile, secrets, fakeFetch);
  const turn = await client.complete({
    systemPrompt: "You are WZD.",
    messages: [{ role: "user", content: "What skills exist?" }],
    tools: [{
      name: "list_skills",
      description: "List skills",
      approval: "auto",
      parameters: { type: "object", properties: {} },
    }],
  });

  expect(turn.toolCalls).toEqual([{ id: "call_1", name: "list_skills", arguments: {} }]);
  expect(turn.usage).toEqual({ inputTokens: 15, outputTokens: 5, totalTokens: 20 });
  expect(requests[0]?.url).toBe("https://openrouter.ai/api/v1/chat/completions");
  expect(requests[0]?.headers.get("Authorization")).toBe("Bearer test-secret");
  expect(requests[0]?.headers.get("HTTP-Referer")).toBe("https://wzd.sh");
});

test("Google Gemini client uses x-goog-api-key, parses function calls, preserves thoughtSignature, and tests models", async () => {
  const credential = { type: "keychain" as const, service: "test", account: "gemini" };
  const profile = ModelProfileSchema.parse({
    id: "gemini",
    displayName: "Google Gemini",
    source: "byok",
    transport: "gemini",
    model: "gemini-2.5-pro",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta",
    credential,
  });
  const secrets = new MemorySecretStore();
  await secrets.save(credential, "gem-secret");

  const requests: Array<{ url: string; headers: Headers; body?: Record<string, unknown> }> = [];
  let callCount = 0;
  const fakeFetch = async (request: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const url = String(request);
    requests.push({
      url,
      headers: new Headers(init?.headers),
      body: init?.body ? JSON.parse(String(init.body)) as Record<string, unknown> : undefined,
    });
    if (url.includes("/models?pageSize=")) {
      return Response.json({
        models: [{ name: "models/gemini-2.5-pro" }, { name: "models/gemini-2.5-flash" }],
      });
    }
    callCount += 1;
    if (callCount === 1) {
      return Response.json({
        candidates: [{
          content: {
            parts: [{
              functionCall: { name: "load_skill", args: { name: "wzd-scan" } },
              thoughtSignature: "sig-abc",
            }],
          },
        }],
        usageMetadata: { promptTokenCount: 20, candidatesTokenCount: 8, totalTokenCount: 28 },
      });
    }
    return Response.json({
      candidates: [{ content: { parts: [{ text: "Loaded wzd-scan and ready." }] } }],
      usageMetadata: { promptTokenCount: 30, candidatesTokenCount: 10, totalTokenCount: 40 },
    });
  };

  const client = new GeminiClient(profile, secrets, fakeFetch);
  const tested = await client.testConnection();
  expect(tested).toEqual({
    modelAvailable: true,
    modelCount: 2,
    models: ["gemini-2.5-pro", "gemini-2.5-flash"],
  });
  expect(requests[0]?.headers.get("x-goog-api-key")).toBe("gem-secret");

  const first = await client.complete({
    systemPrompt: "WZD",
    messages: [{ role: "user", content: "Run wzd-scan" }],
    tools: [{
      name: "load_skill",
      description: "Load a skill",
      approval: "auto",
      parameters: { type: "object", properties: { name: { type: "string" } }, required: ["name"], additionalProperties: false },
    }],
  });
  expect(first.toolCalls[0]?.name).toBe("load_skill");

  const second = await client.complete({
    systemPrompt: "WZD",
    messages: [
      { role: "user", content: "Run wzd-scan" },
      { role: "assistant", content: "", toolCalls: first.toolCalls },
      { role: "tool", toolCallId: first.toolCalls[0]!.id, name: "load_skill", content: "# WZD Scan" },
    ],
    tools: [],
  });
  expect(second.content).toBe("Loaded wzd-scan and ready.");
  const secondContents = requests[2]?.body?.contents as Array<{ role: string; parts: Array<Record<string, unknown>> }>;
  expect(secondContents[1]?.parts[0]?.thoughtSignature).toBe("sig-abc");
});

test("Anthropic client uses x-api-key, anthropic-version, and parses tool_use blocks", async () => {
  const credential = { type: "keychain" as const, service: "test", account: "anthropic" };
  const profile = ModelProfileSchema.parse({
    id: "anthropic",
    displayName: "Anthropic",
    source: "byok",
    transport: "anthropic",
    model: "claude-sonnet-4-5",
    baseUrl: "https://api.anthropic.com/v1",
    credential,
  });
  const secrets = new MemorySecretStore();
  await secrets.save(credential, "ant-secret");

  let capturedHeaders: Headers | undefined;
  const fakeFetch = async (_request: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    capturedHeaders = new Headers(init?.headers);
    return Response.json({
      content: [
        { type: "text", text: "Checking skills." },
        { type: "tool_use", id: "toolu_1", name: "list_skills", input: {} },
      ],
      usage: { input_tokens: 10, output_tokens: 7 },
    });
  };

  const client = new AnthropicClient(profile, secrets, fakeFetch);
  const result = await client.complete({
    systemPrompt: "WZD",
    messages: [{ role: "user", content: "List skills" }],
    tools: [],
  });

  expect(capturedHeaders?.get("x-api-key")).toBe("ant-secret");
  expect(capturedHeaders?.get("anthropic-version")).toBe("2023-06-01");
  expect(result.content).toBe("Checking skills.");
  expect(result.toolCalls).toEqual([{ id: "toolu_1", name: "list_skills", arguments: {} }]);
  expect(result.usage).toEqual({ inputTokens: 10, outputTokens: 7, totalTokens: 17 });
});

test("SkillsAgent runs multi-step tool loop, writes workspace drafts, and enforces shell approval gate", async () => {
  const root = await mkdtemp(join(tmpdir(), "wzd-agent-loop-"));
  const workspaceDir = join(root, "workspace");
  const skillsDir = join(root, "skills");
  try {
    await mkdir(workspaceDir, { recursive: true });
    await mkdir(join(skillsDir, "wzd-scan"), { recursive: true });
    await writeFile(
      join(skillsDir, "wzd-scan", "SKILL.md"),
      "---\nname: wzd-scan\ndescription: Fast market research.\n---\n# WZD Scan\nSave raw material first.\n",
    );

    const profile = ModelProfileSchema.parse({
      id: "openai",
      displayName: "OpenAI",
      source: "byok",
      transport: "openai-compatible",
      apiStyle: "chat-completions",
      model: "gpt-test",
      credential: { type: "environment", variable: "OPENAI_API_KEY" },
    });

    let step = 0;
    const fakeFetch = async (): Promise<Response> => {
      step += 1;
      if (step === 1) {
        return Response.json({
          choices: [{
            message: {
              content: null,
              tool_calls: [
                {
                  id: "c1",
                  type: "function",
                  function: { name: "load_skill", arguments: JSON.stringify({ name: "wzd-scan" }) },
                },
                {
                  id: "c2",
                  type: "function",
                  function: {
                    name: "write_file",
                    arguments: JSON.stringify({ path: "brief.md", content: "# Scan draft\n" }),
                  },
                },
                {
                  id: "c3",
                  type: "function",
                  function: {
                    name: "run_shell",
                    arguments: JSON.stringify({ command: "echo should-not-run", reason: "test gate" }),
                  },
                },
              ],
            },
          }],
          usage: { prompt_tokens: 10, completion_tokens: 10, total_tokens: 20 },
        });
      }
      return Response.json({
        choices: [{ message: { content: "Draft written to brief.md; stopped before shell command as requested." } }],
        usage: { prompt_tokens: 20, completion_tokens: 12, total_tokens: 32 },
      });
    };

    const approvalRequests: string[] = [];
    const client = new OpenAICompatibleClient(profile, { resolve: async () => "key" }, fakeFetch);
    const agent = new SkillsAgent({
      client,
      workspaceDir,
      skillsDir,
      approve: async (request) => {
        approvalRequests.push(request.summary);
        return false;
      },
    });

    const result = await agent.send("Run wzd-scan and draft brief.md");

    expect(result.content).toContain("Draft written to brief.md");
    expect(result.usage.totalTokens).toBe(52);
    expect(result.toolCallsExecuted).toBe(2);
    expect(approvalRequests).toEqual(["echo should-not-run"]);
    expect(await readFile(join(workspaceDir, "brief.md"), "utf8")).toBe("# Scan draft\n");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("inspect_image loads an image from read-only --assets mount and sends multimodal input", async () => {
  const root = await mkdtemp(join(tmpdir(), "wzd-vision-test-"));
  const workspaceDir = join(root, "workspace");
  const skillsDir = join(root, "skills");
  const assetsDir = join(root, "assets");
  try {
    await mkdir(workspaceDir, { recursive: true });
    await mkdir(skillsDir, { recursive: true });
    await mkdir(assetsDir, { recursive: true });
    // Minimal 1x1 PNG bytes
    const pngBytes = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
      "base64",
    );
    await writeFile(join(assetsDir, "hero.png"), pngBytes);

    const profile = ModelProfileSchema.parse({
      id: "openrouter",
      displayName: "OpenRouter",
      source: "byok",
      transport: "openai-compatible",
      apiStyle: "chat-completions",
      model: "anthropic/claude-sonnet-4.5",
      baseUrl: "https://openrouter.ai/api/v1",
      credential: { type: "environment", variable: "OPENROUTER_API_KEY" },
    });

    const bodies: Array<Record<string, unknown>> = [];
    let step = 0;
    const fakeFetch = async (_request: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
      bodies.push(JSON.parse(String(init?.body)) as Record<string, unknown>);
      step += 1;
      if (step === 1) {
        return Response.json({
          choices: [{
            message: {
              content: null,
              tool_calls: [{
                id: "img_1",
                type: "function",
                function: {
                  name: "inspect_image",
                  arguments: JSON.stringify({ path: "hero.png", source: "assets" }),
                },
              }],
            },
          }],
        });
      }
      return Response.json({
        choices: [{ message: { content: "Inspected hero.png." } }],
      });
    };

    const client = new OpenAICompatibleClient(profile, { resolve: async () => "key" }, fakeFetch);
    const agent = new SkillsAgent({ client, workspaceDir, skillsDir, assetsDir });
    const result = await agent.send("Inspect hero.png in assets");

    expect(result.content).toBe("Inspected hero.png.");
    const secondMessages = bodies[1]?.messages as Array<{ role: string; content: unknown }>;
    const imageMessage = secondMessages.find((msg) => msg.role === "user" && Array.isArray(msg.content));
    expect(imageMessage).toBeDefined();
    expect(JSON.stringify(imageMessage?.content)).toContain("data:image/png;base64,");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("terminal theme highlights headings, bold, and code with WZD accent and respects NO_COLOR", () => {
  const colored = createTerminalTheme({ isTTY: false }, { FORCE_COLOR: "1" });
  const plain = createTerminalTheme({ isTTY: true }, { NO_COLOR: "1" });
  const rendered = renderAgentContent("## Summary\n**Price:** `$82` via `wzdsh skills sync`\n```bash\nwzdsh run wzd-scan\n```\nDone.", colored);

  expect(rendered).toContain("\u001b[38;2;255;255;255m\u001b[1mSummary\u001b[0m\u001b[0m");
  expect(rendered).toContain("\u001b[38;2;255;255;255m\u001b[1mPrice:\u001b[0m\u001b[0m");
  expect(rendered).not.toContain("**Price:**");
  expect(rendered).toContain("\u001b[38;2;111;143;232mwzdsh skills sync\u001b[0m");
  expect(rendered).toContain("\u001b[38;2;111;143;232mwzdsh run wzd-scan\u001b[0m");
  expect(plain.accent("wzd ›")).toBe("wzd ›");
});

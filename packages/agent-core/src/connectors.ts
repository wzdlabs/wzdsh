import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { z } from "zod";

export const ConnectorSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9_-]*$/, "Use lowercase letters, numbers, hyphens, or underscores"),
  name: z.string().min(1),
  transport: z.literal("stdio").default("stdio"),
  command: z.string().min(1),
  args: z.array(z.string()).default([]),
  env: z.record(z.string(), z.string()).default({}),
  enabled: z.boolean().default(true),
  approval: z.enum(["confirm", "auto"]).default("confirm"),
}).strict();

export const ConnectorsConfigSchema = z.object({
  schemaVersion: z.literal(1),
  connectors: z.array(ConnectorSchema),
}).strict().superRefine((config, context) => {
  const seen = new Set<string>();
  for (const [index, connector] of config.connectors.entries()) {
    if (seen.has(connector.id)) {
      context.addIssue({ code: "custom", message: `Duplicate connector id: ${connector.id}`, path: ["connectors", index, "id"] });
    }
    seen.add(connector.id);
  }
});

export type ConnectorConfig = z.infer<typeof ConnectorSchema>;
export type ConnectorsConfig = z.infer<typeof ConnectorsConfigSchema>;

export function emptyConnectorsConfig(): ConnectorsConfig {
  return { schemaVersion: 1, connectors: [] };
}

export function upsertConnector(config: ConnectorsConfig, input: ConnectorConfig): ConnectorsConfig {
  const current = ConnectorsConfigSchema.parse(config);
  const connector = ConnectorSchema.parse(input);
  const next = [...current.connectors];
  const index = next.findIndex((item) => item.id === connector.id);
  if (index >= 0) next[index] = connector;
  else next.push(connector);
  return ConnectorsConfigSchema.parse({ ...current, connectors: next });
}

export function removeConnector(config: ConnectorsConfig, id: string): ConnectorsConfig {
  const current = ConnectorsConfigSchema.parse(config);
  const next = current.connectors.filter((item) => item.id !== id);
  if (next.length === current.connectors.length) {
    throw new Error(`Connector does not exist: ${id}`);
  }
  return ConnectorsConfigSchema.parse({ ...current, connectors: next });
}

export class FileConnectorRepository {
  constructor(private readonly filePath: string) {}

  async load(): Promise<ConnectorsConfig> {
    try {
      const raw = await readFile(this.filePath, "utf8");
      return ConnectorsConfigSchema.parse(JSON.parse(raw));
    } catch (error) {
      if (error instanceof Error && "code" in error && error.code === "ENOENT") {
        return emptyConnectorsConfig();
      }
      throw error;
    }
  }

  async save(config: ConnectorsConfig): Promise<void> {
    const validated = ConnectorsConfigSchema.parse(config);
    await mkdir(dirname(this.filePath), { recursive: true });
    const temporary = `${this.filePath}.${randomUUID()}.tmp`;
    await writeFile(temporary, `${JSON.stringify(validated, null, 2)}\n`, { encoding: "utf8", mode: 0o600 });
    await rename(temporary, this.filePath);
  }
}

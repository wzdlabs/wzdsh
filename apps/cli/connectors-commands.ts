import { join } from "node:path";
import {
  ConnectorSchema,
  FileConnectorRepository,
  removeConnector,
  upsertConnector,
} from "../../packages/agent-core/src";
import type { TerminalTheme } from "./theme";

type ConnectorsCommandOptions = {
  args: string[];
  wzdRoot: string;
  output: NodeJS.WriteStream;
  errorOutput: NodeJS.WriteStream;
  theme: TerminalTheme;
};

const connectorsHelp = `WZD MCP connectors (plugins)

Usage:
  wzdsh connectors list
  wzdsh connectors add <id> --command <cmd> [--arg <val>...] [--name <label>] [--approval confirm|auto]
  wzdsh connectors enable <id>
  wzdsh connectors disable <id>
  wzdsh connectors remove <id>

Example:
  wzdsh connectors add notion --name "Notion" --command npx --arg -y --arg @notionhq/notion-mcp-server
`;

export async function runConnectorsCommand(options: ConnectorsCommandOptions): Promise<void> {
  const repository = new FileConnectorRepository(join(options.wzdRoot, "connectors.json"));
  const [subcommand] = options.args;

  if (!subcommand || subcommand === "list") {
    const config = await repository.load();
    options.output.write(`${options.theme.faint("MCP CONNECTORS")}\n\n`);
    if (config.connectors.length === 0) {
      options.output.write(
        `No MCP connectors configured.\n` +
        `Add one with ${options.theme.primary("wzdsh connectors add <id> --command <cmd>")}.\n`,
      );
      return;
    }
    for (const connector of config.connectors) {
      const marker = connector.enabled ? options.theme.accent("●") : options.theme.faint("○");
      const state = connector.enabled ? "enabled" : "disabled";
      options.output.write(`${marker} ${options.theme.primary(connector.id)} · ${connector.name} ${options.theme.faint(`(${state}, approval: ${connector.approval})`)}\n`);
      options.output.write(`  ${options.theme.faint(`${connector.command} ${connector.args.join(" ")}`.trim())}\n`);
    }
    return;
  }

  if (subcommand === "--help" || subcommand === "-h" || subcommand === "help") {
    options.output.write(connectorsHelp);
    return;
  }

  if (subcommand === "add") {
    const id = options.args[1];
    const command = flag(options.args, "--command");
    if (!id || id.startsWith("--") || !command) {
      throw new Error("Usage: wzdsh connectors add <id> --command <cmd> [--arg <val>...] [--name <label>] [--approval confirm|auto]");
    }
    const name = flag(options.args, "--name") ?? id;
    const approval = (flag(options.args, "--approval") ?? "confirm") as "confirm" | "auto";
    const connectorArgs = repeatedFlag(options.args, "--arg");
    const envPairs = repeatedFlag(options.args, "--env");
    const env: Record<string, string> = {};
    for (const pair of envPairs) {
      const eq = pair.indexOf("=");
      if (eq > 0) env[pair.slice(0, eq)] = pair.slice(eq + 1);
    }

    const connector = ConnectorSchema.parse({
      id,
      name,
      transport: "stdio",
      command,
      args: connectorArgs,
      env,
      enabled: true,
      approval,
    });

    const current = await repository.load();
    await repository.save(upsertConnector(current, connector));
    options.output.write(`${options.theme.accent("saved")} connector ${connector.id} (${connector.command})\n`);
    return;
  }

  if (subcommand === "enable" || subcommand === "disable") {
    const id = options.args[1];
    if (!id) throw new Error(`Usage: wzdsh connectors ${subcommand} <id>`);
    const current = await repository.load();
    const existing = current.connectors.find((item) => item.id === id);
    if (!existing) throw new Error(`Connector does not exist: ${id}`);
    await repository.save(upsertConnector(current, { ...existing, enabled: subcommand === "enable" }));
    options.output.write(`${options.theme.accent(`${subcommand}d`)} ${id}\n`);
    return;
  }

  if (subcommand === "remove") {
    const id = options.args[1];
    if (!id) throw new Error("Usage: wzdsh connectors remove <id>");
    const current = await repository.load();
    await repository.save(removeConnector(current, id));
    options.output.write(`${options.theme.soft("removed")} ${id}\n`);
    return;
  }

  options.errorOutput.write(`Unknown connectors command: ${subcommand}\n\n${connectorsHelp}`);
  process.exitCode = 1;
}

function flag(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
}

function repeatedFlag(args: string[], name: string): string[] {
  const values: string[] = [];
  for (let index = 0; index < args.length; index += 1) {
    if (args[index] === name && args[index + 1] !== undefined) {
      values.push(args[index + 1]!);
      index += 1;
    }
  }
  return values;
}

export { connectorsHelp };

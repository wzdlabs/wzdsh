#!/usr/bin/env bun

import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output, stderr } from "node:process";
import packageMetadata from "../../package.json" with { type: "json" };
import {
  FileConnectorRepository,
  FileModelProfileRepository,
  loadSkillCatalog,
  loadSkillDocument,
  type AgentEvent,
  type AgentEventSink,
  type AgentUsage,
  type ApprovalRequest,
  type ModelProfile,
  type SkillDocument,
} from "../../packages/agent-core/src";
import {
  createProviderClient,
  McpToolManager,
  PlatformSecretStore,
  resolveSkillsLocation,
  SkillsAgent,
  syncSkillsRepo,
} from "../../packages/agent-runtime/src";
import { runConnectorsCommand } from "./connectors-commands";
import { runModelsCommand } from "./model-commands";
import { runSkillsCommand } from "./skills-commands";
import { createTerminalTheme, renderAgentContent, type TerminalTheme } from "./theme";

const wzdRoot = process.env.WZD_HOME?.trim() || join(homedir(), ".wzd");
const modelConfigPath = join(wzdRoot, "models.json");
const connectorsConfigPath = join(wzdRoot, "connectors.json");
const theme = createTerminalTheme(output);

const rootHelp = `WZD — terminal agent powered by wzd-skills

Usage:
  wzdsh <command>

Commands:
  run         Start the WZD agent or run a specific skill
  chat        Start an interactive WZD agent session
  skills      Sync, list, and inspect skills from wzdlabs/wzd-skills
  models      Add, test, and switch AI model APIs (OpenRouter, Gemini, Anthropic, OpenAI, custom)
  connectors  Manage MCP plugins and external connectors
  help        Show this help
  version     Show the installed version

Run "wzdsh run --help", "wzdsh skills --help", "wzdsh models --help", or "wzdsh connectors --help" for details.
`;

const runHelp = `WZD — Skills Agent

Usage:
  wzdsh run [skill] [prompt...] [options]
  wzdsh chat [options]

Options:
  --skill <name>         Pre-load a skill (e.g. wzd-scan, wzd-meta-ads, wzd-email-audit)
  --profile <id>         Use a specific saved model profile for this session
  --model <slug>         Override the model slug for this session
  --workspace <dir>      Client workspace directory (defaults to current directory)
  --assets <dir>         Mount a read-only assets directory (e.g. Google Drive client assets)
  --skills-dir <dir>     Override skills directory (defaults to WZD_SKILLS_DIR or ~/.wzd/skills)
  --once                 Run the initial prompt once and exit
  --yes                  Auto-approve guarded tools in this run (use with care)
  --help                 Show this help

Session commands:
  /skills                List available skills
  /use <skill>           Activate a skill for the current session
  /unuse                 Clear the active skill
  /sync                  Pull latest wzdlabs/wzd-skills
  /assets [dir|clear]    Show, mount, or clear the read-only assets folder
  /model [profile-id]    Show active model or switch profile live
  /usage                 Show session token usage
  /workspace             Show active workspace, assets, and skills directory
  /clear                 Reset conversation history
  /help                  Show session commands
  /quit                  Exit
`;

class SessionUsage {
  inputTokens = 0;
  outputTokens = 0;
  totalTokens = 0;

  add(usage: AgentUsage): void {
    this.inputTokens += usage.inputTokens;
    this.outputTokens += usage.outputTokens;
    this.totalTokens += usage.totalTokens;
  }
}

class TerminalEventSink implements AgentEventSink {
  constructor(
    private readonly terminalTheme: TerminalTheme,
    private readonly usage: SessionUsage,
  ) {}

  emit(event: AgentEvent): void {
    if (event.type === "status") {
      output.write(`${this.terminalTheme.faint(event.message)}\n`);
      return;
    }
    if (event.type === "tool_call") {
      output.write(`${this.terminalTheme.faint(`▸ ${event.toolName}`)} ${this.terminalTheme.soft(event.summary)}\n`);
      return;
    }
    if (event.type === "tool_result") {
      if (event.isError) {
        output.write(`${this.terminalTheme.error(`✗ ${event.toolName}`)} ${this.terminalTheme.faint(event.summary)}\n`);
      }
      return;
    }
    if (event.type === "approval_denied") {
      output.write(`${this.terminalTheme.error("denied")} ${this.terminalTheme.faint(event.summary)}\n`);
      return;
    }
    if (event.type === "assistant_message") {
      if (event.usage) this.usage.add(event.usage);
      output.write(`\n${this.terminalTheme.accent("wzd ›")} ${renderAgentContent(event.content, this.terminalTheme)}\n`);
    }
  }
}

async function resolveActiveProfile(
  repository: FileModelProfileRepository,
  requestedProfileId?: string,
  modelOverride?: string,
): Promise<ModelProfile> {
  const config = await repository.load();
  const profileId = requestedProfileId ?? config.activeProfileId;
  const profile = config.profiles.find((item) => item.id === profileId);
  if (!profile) {
    if (requestedProfileId) {
      throw new Error(`Model profile does not exist: ${requestedProfileId}`);
    }
    throw new Error("No model profile configured. Run `wzdsh models add` first.");
  }
  return modelOverride ? { ...profile, model: modelOverride } : profile;
}

function parseRunArgs(args: string[]): {
  skillFlag?: string;
  profileId?: string;
  modelOverride?: string;
  workspaceDir: string;
  assetsDir: string | null;
  skillsDirOverride?: string;
  once: boolean;
  autoApprove: boolean;
  positional: string[];
} {
  let skillFlag: string | undefined;
  let profileId: string | undefined;
  let modelOverride: string | undefined;
  let workspaceDir = process.cwd();
  let assetsDir: string | null = null;
  let skillsDirOverride: string | undefined;
  let once = false;
  let autoApprove = false;
  const positional: string[] = [];

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index]!;
    if (arg === "--skill" && args[index + 1]) {
      skillFlag = args[++index];
    } else if (arg === "--profile" && args[index + 1]) {
      profileId = args[++index];
    } else if (arg === "--model" && args[index + 1]) {
      modelOverride = args[++index];
    } else if (arg === "--workspace" && args[index + 1]) {
      workspaceDir = resolve(args[++index]!);
    } else if (arg === "--assets" && args[index + 1]) {
      assetsDir = resolve(args[++index]!);
    } else if (arg === "--skills-dir" && args[index + 1]) {
      skillsDirOverride = args[++index];
    } else if (arg === "--once") {
      once = true;
    } else if (arg === "--yes") {
      autoApprove = true;
    } else if (!arg.startsWith("--")) {
      positional.push(arg);
    }
  }

  return {
    skillFlag,
    profileId,
    modelOverride,
    workspaceDir,
    assetsDir,
    skillsDirOverride,
    once,
    autoApprove,
    positional,
  };
}

async function runAgentSession(rawArgs: string[]): Promise<void> {
  const parsed = parseRunArgs(rawArgs);
  const modelRepository = new FileModelProfileRepository(modelConfigPath);
  const connectorRepository = new FileConnectorRepository(connectorsConfigPath);
  const secrets = new PlatformSecretStore();
  let profile = await resolveActiveProfile(modelRepository, parsed.profileId, parsed.modelOverride);

  const skillsLocation = await resolveSkillsLocation({
    wzdRoot,
    overrideDir: parsed.skillsDirOverride,
  });
  const catalog = await loadSkillCatalog(skillsLocation.directory);

  let selectedSkillName = parsed.skillFlag;
  let promptParts = [...parsed.positional];
  if (!selectedSkillName && promptParts.length > 0) {
    const candidate = promptParts[0]!.toLowerCase();
    if (catalog.some((skill) => skill.name.toLowerCase() === candidate)) {
      selectedSkillName = promptParts.shift();
    }
  }

  let activeSkill: SkillDocument | null = null;
  if (selectedSkillName) {
    activeSkill = await loadSkillDocument(skillsLocation.directory, selectedSkillName);
  }

  const connectorsConfig = await connectorRepository.load();
  const mcpManager = new McpToolManager();
  const { tools: mcpTools, warnings: mcpWarnings } = await mcpManager.loadTools(connectorsConfig.connectors);

  const initialPrompt = promptParts.join(" ").trim();
  const usage = new SessionUsage();
  const sink = new TerminalEventSink(theme, usage);
  const readline = parsed.once ? null : createInterface({ input, output });
  let currentAssetsDir = parsed.assetsDir;

  const approve = async (request: ApprovalRequest): Promise<boolean> => {
    if (parsed.autoApprove) return true;
    if (!readline || !input.isTTY) {
      output.write(`${theme.error("approval required")} (pass --yes for non-interactive runs)\n`);
      return false;
    }
    output.write(`\n${theme.accent("APPROVAL REQUIRED")} · ${theme.primary(request.toolName)}\n`);
    output.write(`${theme.soft(request.details)}\n`);
    const answer = (await readline.question(`${theme.primary("Approve? [y/N]:")} `)).trim().toLowerCase();
    return answer === "y" || answer === "yes";
  };

  try {
    const agent = new SkillsAgent({
      client: createProviderClient(profile, secrets),
      workspaceDir: parsed.workspaceDir,
      skillsDir: skillsLocation.directory,
      assetsDir: currentAssetsDir,
      activeSkill,
      extraTools: mcpTools,
      approve,
      events: sink,
    });

    if (parsed.once) {
      if (!initialPrompt) {
        throw new Error("Pass a prompt when using --once, e.g. `wzdsh run wzd-scan \"Brand\" --once`.");
      }
      await agent.send(initialPrompt);
      return;
    }

    output.write(
      `\n${theme.primary("WZD")} ${theme.faint(`v${packageMetadata.version}`)} ` +
      `${theme.faint("·")} ${theme.accent(profile.id)} ${theme.faint(`(${profile.model})`)}\n` +
      `${theme.faint("workspace")} ${theme.soft(parsed.workspaceDir)}\n` +
      `${theme.faint("skills")}    ${theme.soft(`${catalog.length} loaded from ${skillsLocation.directory}`)}\n`,
    );
    if (currentAssetsDir) {
      output.write(`${theme.faint("assets")}    ${theme.soft(`${currentAssetsDir} (read-only)`)}\n`);
    }
    if (mcpTools.length > 0) {
      output.write(`${theme.faint("plugins")}   ${theme.soft(`${mcpTools.length} MCP tools connected`)}\n`);
    }
    for (const warning of mcpWarnings) {
      output.write(`${theme.error("connector")} ${theme.faint(warning)}\n`);
    }
    if (activeSkill) {
      output.write(`${theme.faint("active")}    ${theme.accent(activeSkill.name)}\n`);
    }
    if (catalog.length === 0) {
      output.write(`${theme.faint("Tip:")} run ${theme.primary("wzdsh skills sync")} or ${theme.primary("/sync")} to pull wzdlabs/wzd-skills.\n`);
    }
    output.write(`${theme.faint("Type /help for commands. Normal text goes to the agent.")}\n`);

    if (initialPrompt) {
      await agent.send(initialPrompt);
    }

    for (;;) {
      const promptPrefix = agent.getActiveSkill()
        ? `${theme.faint(`[${agent.getActiveSkill()!.name}]`)} ${theme.accent("you ›")} `
        : `${theme.accent("you ›")} `;

      let line: string;
      try {
        line = (await readline!.question(`\n${promptPrefix}`)).trim();
      } catch (error) {
        if (error instanceof Error && "code" in error && error.code === "ERR_USE_AFTER_CLOSE") break;
        throw error;
      }

      if (!line) continue;
      if (line === "/quit" || line === "/exit") break;
      if (line === "/help") {
        output.write(`\n${runHelp}`);
        continue;
      }
      if (line === "/skills") {
        const currentCatalog = await loadSkillCatalog(skillsLocation.directory);
        if (currentCatalog.length === 0) {
          output.write(`${theme.faint("No skills found.")} Run ${theme.primary("/sync")} to pull wzdlabs/wzd-skills.\n`);
        } else {
          for (const skill of currentCatalog) {
            const activeMarker = agent.getActiveSkill()?.name === skill.name ? theme.accent("●") : theme.faint("○");
            output.write(`${activeMarker} ${theme.primary(skill.name)} ${theme.soft(`— ${skill.description}`)}\n`);
          }
        }
        continue;
      }
      if (line === "/unuse") {
        agent.clearSkill();
        output.write(`${theme.soft("cleared")} active skill\n`);
        continue;
      }
      if (line.startsWith("/use ")) {
        const name = line.slice(5).trim();
        try {
          const loaded = await agent.activateSkill(name);
          output.write(`${theme.accent("active")} ${loaded.name}\n`);
        } catch (error) {
          output.write(`${theme.error(error instanceof Error ? error.message : String(error))}\n`);
        }
        continue;
      }
      if (line === "/assets" || line.startsWith("/assets ")) {
        const arg = line.slice(7).trim();
        if (!arg) {
          output.write(`${theme.faint("assets")} ${currentAssetsDir ?? "none mounted (use /assets <dir>)"}\n`);
        } else if (arg === "clear") {
          currentAssetsDir = null;
          agent.setAssetsDir(null);
          output.write(`${theme.soft("cleared")} assets mount\n`);
        } else {
          currentAssetsDir = resolve(arg);
          agent.setAssetsDir(currentAssetsDir);
          output.write(`${theme.accent("mounted")} ${currentAssetsDir} (read-only)\n`);
        }
        continue;
      }
      if (line === "/sync") {
        try {
          const result = await syncSkillsRepo({ wzdRoot, targetDir: parsed.skillsDirOverride });
          output.write(`${theme.accent(result.action)} ${result.skills.length} skills (${result.commit ?? result.branch})\n`);
        } catch (error) {
          output.write(`${theme.error(error instanceof Error ? error.message : String(error))}\n`);
        }
        continue;
      }
      if (line === "/model" || line.startsWith("/model ")) {
        const requested = line.slice(6).trim();
        if (!requested) {
          output.write(`${theme.accent("●")} ${profile.id} · ${profile.displayName} · ${profile.model}\n`);
        } else {
          try {
            profile = await resolveActiveProfile(modelRepository, requested);
            agent.setClient(createProviderClient(profile, secrets));
            output.write(`${theme.accent("switched")} ${profile.id} · ${profile.model}\n`);
          } catch (error) {
            output.write(`${theme.error(error instanceof Error ? error.message : String(error))}\n`);
          }
        }
        continue;
      }
      if (line === "/usage") {
        output.write(`${theme.faint("SESSION USAGE")}\n${usage.inputTokens} input · ${usage.outputTokens} output · ${usage.totalTokens} total tokens\n`);
        continue;
      }
      if (line === "/workspace") {
        output.write(
          `${theme.faint("workspace")} ${parsed.workspaceDir}\n` +
          `${theme.faint("assets")}    ${currentAssetsDir ?? "none"}\n` +
          `${theme.faint("skills")}    ${skillsLocation.directory}\n`,
        );
        continue;
      }
      if (line === "/clear") {
        agent.clearHistory();
        output.write(`${theme.soft("cleared")} conversation history\n`);
        continue;
      }
      if (line.startsWith("/")) {
        output.write(`${theme.faint("Unknown command. Type /help to see available commands.")}\n`);
        continue;
      }

      try {
        await agent.send(line);
      } catch (error) {
        output.write(`${theme.error("Error:")} ${error instanceof Error ? error.message : String(error)}\n`);
      }
    }
  } finally {
    readline?.close();
    await mcpManager.dispose();
  }
}

async function main(): Promise<void> {
  const command = process.argv[2];
  if (!command || command === "help" || command === "--help" || command === "-h") {
    output.write(rootHelp);
    return;
  }
  if (command === "version" || command === "--version" || command === "-v") {
    output.write(`${packageMetadata.version}\n`);
    return;
  }
  if (command === "models") {
    await runModelsCommand({ args: process.argv.slice(3), wzdRoot, input, output, errorOutput: stderr, theme });
    return;
  }
  if (command === "skills") {
    await runSkillsCommand({ args: process.argv.slice(3), wzdRoot, output, errorOutput: stderr, theme });
    return;
  }
  if (command === "connectors") {
    await runConnectorsCommand({ args: process.argv.slice(3), wzdRoot, output, errorOutput: stderr, theme });
    return;
  }
  if (command === "run" || command === "chat") {
    const rest = process.argv.slice(3);
    if (rest.includes("--help") || rest.includes("-h")) {
      output.write(runHelp);
      return;
    }
    await runAgentSession(rest);
    return;
  }

  stderr.write(`Unknown command: ${command}\n\n${rootHelp}`);
  process.exitCode = 1;
}

try {
  await main();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  stderr.write(`${theme.error("WZD could not continue:")} ${message}\n`);
  process.exitCode = 1;
}

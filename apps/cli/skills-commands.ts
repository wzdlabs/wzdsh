import { stat } from "node:fs/promises";
import { join, resolve } from "node:path";
import {
  FileSkillsSourceRepository,
  loadSkillCatalog,
  loadSkillDocument,
} from "../../packages/agent-core/src";
import { resolveSkillsLocation, syncSkillsRepo } from "../../packages/agent-runtime/src";
import type { TerminalTheme } from "./theme";

type SkillsCommandOptions = {
  args: string[];
  wzdRoot: string;
  output: NodeJS.WriteStream;
  errorOutput: NodeJS.WriteStream;
  theme: TerminalTheme;
};

const skillsHelp = `WZD skills (synced from wzdlabs/wzd-skills)

Usage:
  wzdsh skills list [--skills-dir <dir>]
  wzdsh skills sync [--repo <url>] [--branch <name>]
  wzdsh skills show <skill-name> [--skills-dir <dir>]
  wzdsh skills path [--skills-dir <dir>]
  wzdsh skills link <local-dir>
  wzdsh skills unlink

Environment:
  WZD_SKILLS_DIR         Override skills directory for the current command
`;

export async function runSkillsCommand(options: SkillsCommandOptions): Promise<void> {
  const [subcommand] = options.args;
  const overrideDir = flag(options.args, "--skills-dir");

  if (!subcommand || subcommand === "list") {
    const location = await resolveSkillsLocation({ wzdRoot: options.wzdRoot, overrideDir });
    const skills = await loadSkillCatalog(location.directory);
    options.output.write(`${options.theme.faint("WZD SKILLS")} ${options.theme.faint(`(${location.directory})`)}\n\n`);
    if (skills.length === 0) {
      options.output.write(
        `No skills found in ${location.directory}.\n` +
        `Run ${options.theme.primary("wzdsh skills sync")} to pull wzdlabs/wzd-skills, ` +
        `or ${options.theme.primary("wzdsh skills link <local-dir>")} to point at a local clone.\n`,
      );
      return;
    }
    for (const skill of skills) {
      const refSuffix = skill.references.length > 0
        ? ` ${options.theme.faint(`· ${skill.references.length} refs`)}`
        : "";
      options.output.write(`${options.theme.accent("●")} ${options.theme.primary(skill.name)}${refSuffix}\n`);
      options.output.write(`  ${options.theme.soft(skill.description)}\n`);
    }
    return;
  }

  if (subcommand === "--help" || subcommand === "-h" || subcommand === "help") {
    options.output.write(skillsHelp);
    return;
  }

  if (subcommand === "sync") {
    const repoUrl = flag(options.args, "--repo");
    const branch = flag(options.args, "--branch");
    options.output.write(`${options.theme.faint("syncing")} wzd-skills...\n`);
    const result = await syncSkillsRepo({
      wzdRoot: options.wzdRoot,
      repoUrl,
      branch,
      targetDir: overrideDir,
    });
    const commitSuffix = result.commit ? ` (${result.commit})` : "";
    options.output.write(
      `${options.theme.accent(result.action)} ${result.repoUrl} [${result.branch}]${commitSuffix}\n` +
      `${options.theme.faint(`${result.skills.length} skills available in ${result.directory}`)}\n`,
    );
    return;
  }

  if (subcommand === "show") {
    const name = options.args[1];
    if (!name || name.startsWith("--")) {
      throw new Error("Usage: wzdsh skills show <skill-name>");
    }
    const location = await resolveSkillsLocation({ wzdRoot: options.wzdRoot, overrideDir });
    const skill = await loadSkillDocument(location.directory, name);
    options.output.write(`${options.theme.primary(skill.name)}\n`);
    options.output.write(`${options.theme.soft(skill.description)}\n\n`);
    options.output.write(`${options.theme.faint("FILE")}  ${skill.skillFilePath}\n`);
    if (skill.references.length > 0) {
      options.output.write(`${options.theme.faint("REFS")}\n`);
      for (const reference of skill.references) {
        options.output.write(`  ${options.theme.accent("·")} ${reference}\n`);
      }
    }
    return;
  }

  if (subcommand === "path") {
    const location = await resolveSkillsLocation({ wzdRoot: options.wzdRoot, overrideDir });
    options.output.write(`${options.theme.faint("SKILLS SOURCE")}\n\n`);
    options.output.write(`Directory: ${options.theme.primary(location.directory)}\n`);
    options.output.write(`Mode:      ${options.theme.soft(location.source)}\n`);
    options.output.write(`Repo:      ${options.theme.soft(`${location.config.repoUrl} (${location.config.branch})`)}\n`);
    options.output.write(`Synced:    ${options.theme.soft(location.config.lastSyncedAt ?? "never")}\n`);
    return;
  }

  if (subcommand === "link") {
    const rawPath = options.args[1];
    if (!rawPath || rawPath.startsWith("--")) {
      throw new Error("Usage: wzdsh skills link <local-dir>");
    }
    const localPath = resolve(rawPath);
    const info = await stat(localPath).catch(() => null);
    if (!info || !info.isDirectory()) {
      throw new Error(`Directory does not exist: ${localPath}`);
    }
    const repository = new FileSkillsSourceRepository(join(options.wzdRoot, "skills.json"));
    const current = await repository.load();
    await repository.save({ ...current, localPath });
    const skills = await loadSkillCatalog(localPath);
    options.output.write(`${options.theme.accent("linked")} ${localPath}\n`);
    options.output.write(`${options.theme.faint(`${skills.length} skills discovered`)}\n`);
    return;
  }

  if (subcommand === "unlink") {
    const repository = new FileSkillsSourceRepository(join(options.wzdRoot, "skills.json"));
    const current = await repository.load();
    await repository.save({ ...current, localPath: null });
    options.output.write(`${options.theme.soft("unlinked")} local skills directory (using ${join(options.wzdRoot, "skills")})\n`);
    return;
  }

  options.errorOutput.write(`Unknown skills command: ${subcommand}\n\n${skillsHelp}`);
  process.exitCode = 1;
}

function flag(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
}

export { skillsHelp };

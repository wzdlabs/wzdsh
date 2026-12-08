import { describe, expect, test } from "bun:test";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const cliPath = join(import.meta.dir, "..", "apps", "cli", "index.ts");

async function runCliWithEnvironment(
  environment: Record<string, string>,
  ...args: string[]
): Promise<{ exitCode: number; stdout: string; stderr: string }> {
  const child = Bun.spawn([process.execPath, cliPath, ...args], {
    stdout: "pipe",
    stderr: "pipe",
    env: { ...process.env, ...environment },
  });

  const [exitCode, stdout, stderr] = await Promise.all([
    child.exited,
    new Response(child.stdout).text(),
    new Response(child.stderr).text(),
  ]);

  return { exitCode, stdout, stderr };
}

async function runCli(...args: string[]): Promise<{ exitCode: number; stdout: string; stderr: string }> {
  return runCliWithEnvironment({}, ...args);
}

describe("WZD command router", () => {
  test("shows skills-agent commands at the root and removes legacy python tutor command", async () => {
    const result = await runCli("--help");

    expect(result.exitCode).toBe(0);
    expect(result.stdout).toContain("wzdsh <command>");
    expect(result.stdout).toContain("run         Start the WZD agent or run a specific skill");
    expect(result.stdout).toContain("skills      Sync, list, and inspect skills from wzdlabs/wzd-skills");
    expect(result.stdout).toContain("models      Add, test, and switch AI model APIs");
    expect(result.stdout).toContain("connectors  Manage MCP plugins and external connectors");
    expect(result.stdout).not.toContain("python    Start the guided Python tutor");
  });

  test("rejects the removed python command", async () => {
    const result = await runCli("python");

    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain("Unknown command: python");
  });

  test("adds Gemini and OpenRouter profiles without putting raw secrets in config", async () => {
    const directory = await mkdtemp(join(tmpdir(), "wzd-cli-models-"));
    try {
      const gemini = await runCliWithEnvironment(
        { WZD_HOME: directory, NO_COLOR: "1" },
        "models",
        "add",
        "gemini",
        "--id",
        "gemini",
        "--display-name",
        "Google Gemini",
        "--model",
        "gemini-2.5-pro",
        "--key-env",
        "GEMINI_API_KEY",
        "--skip-test",
      );

      expect(gemini.exitCode).toBe(0);
      expect(gemini.stdout).toContain("selected Google Gemini · gemini-2.5-pro");

      const openrouter = await runCliWithEnvironment(
        { WZD_HOME: directory, NO_COLOR: "1" },
        "models",
        "add",
        "openrouter",
        "--id",
        "router",
        "--display-name",
        "OpenRouter",
        "--model",
        "anthropic/claude-sonnet-4.5",
        "--key-env",
        "OPENROUTER_API_KEY",
        "--skip-test",
      );
      expect(openrouter.exitCode).toBe(0);

      const update = await runCliWithEnvironment(
        { WZD_HOME: directory, NO_COLOR: "1" },
        "models",
        "update",
        "gemini",
        "--model",
        "gemini-2.5-flash",
      );
      expect(update.exitCode).toBe(0);
      expect(update.stdout).toContain("updated gemini · gemini-2.5-flash");

      const config = await readFile(join(directory, "models.json"), "utf8");
      expect(config).toContain('"transport": "gemini"');
      expect(config).toContain('"variable": "GEMINI_API_KEY"');
      expect(config).toContain('"model": "gemini-2.5-flash"');
      expect(config).not.toContain("AIza");
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });

  test("lists, shows, links, and unlinks skills from an independent skills directory", async () => {
    const root = await mkdtemp(join(tmpdir(), "wzd-cli-skills-"));
    const wzdHome = join(root, "wzd-home");
    const skillsRepo = join(root, "wzd-skills");
    try {
      await mkdir(join(skillsRepo, "wzd-scan"), { recursive: true });
      await writeFile(
        join(skillsRepo, "wzd-scan", "SKILL.md"),
        "---\nname: wzd-scan\ndescription: Fast market research.\n---\n# WZD Scan\n",
      );

      const link = await runCliWithEnvironment({ WZD_HOME: wzdHome, NO_COLOR: "1" }, "skills", "link", skillsRepo);
      expect(link.exitCode).toBe(0);
      expect(link.stdout).toContain("linked");
      expect(link.stdout).toContain("1 skills discovered");

      const list = await runCliWithEnvironment({ WZD_HOME: wzdHome, NO_COLOR: "1" }, "skills", "list");
      expect(list.exitCode).toBe(0);
      expect(list.stdout).toContain("wzd-scan");
      expect(list.stdout).toContain("Fast market research.");

      const show = await runCliWithEnvironment({ WZD_HOME: wzdHome, NO_COLOR: "1" }, "skills", "show", "wzd-scan");
      expect(show.exitCode).toBe(0);
      expect(show.stdout).toContain("wzd-scan");
      expect(show.stdout).toContain("SKILL.md");

      const unlink = await runCliWithEnvironment({ WZD_HOME: wzdHome, NO_COLOR: "1" }, "skills", "unlink");
      expect(unlink.exitCode).toBe(0);
      expect(unlink.stdout).toContain("unlinked");
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  test("adds, lists, toggles, and removes MCP connectors", async () => {
    const wzdHome = await mkdtemp(join(tmpdir(), "wzd-cli-connectors-"));
    try {
      const added = await runCliWithEnvironment(
        { WZD_HOME: wzdHome, NO_COLOR: "1" },
        "connectors",
        "add",
        "notion",
        "--name",
        "Notion",
        "--command",
        "npx",
        "--arg",
        "-y",
        "--arg",
        "@notionhq/notion-mcp-server",
      );
      expect(added.exitCode).toBe(0);
      expect(added.stdout).toContain("saved connector notion");

      const list = await runCliWithEnvironment({ WZD_HOME: wzdHome, NO_COLOR: "1" }, "connectors", "list");
      expect(list.exitCode).toBe(0);
      expect(list.stdout).toContain("notion · Notion");
      expect(list.stdout).toContain("approval: confirm");

      const disabled = await runCliWithEnvironment({ WZD_HOME: wzdHome, NO_COLOR: "1" }, "connectors", "disable", "notion");
      expect(disabled.exitCode).toBe(0);
      expect(disabled.stdout).toContain("disabled notion");

      const removed = await runCliWithEnvironment({ WZD_HOME: wzdHome, NO_COLOR: "1" }, "connectors", "remove", "notion");
      expect(removed.exitCode).toBe(0);
      expect(removed.stdout).toContain("removed notion");
    } finally {
      await rm(wzdHome, { recursive: true, force: true });
    }
  });
});

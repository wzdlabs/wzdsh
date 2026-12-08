import { exec } from "node:child_process";
import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { promisify } from "node:util";
import {
  loadSkillCatalog,
  loadSkillDocument,
  readSkillReference,
  type ApprovalRequest,
  type ToolDefinition,
} from "../../agent-core/src";
import type { FetchLike } from "./provider-client";

const executeShell = promisify(exec);

const MAX_READ_BYTES = 64 * 1024;
const MAX_FETCH_BYTES = 120 * 1024;
const MAX_SHELL_OUTPUT = 16 * 1024;

export type ToolContext = {
  workspaceDir: string;
  skillsDir: string;
  fetchImplementation?: FetchLike;
};

export type ExecutableTool = {
  definition: ToolDefinition;
  summarize(args: Record<string, unknown>): string;
  approvalRequest?(args: Record<string, unknown>, context: ToolContext): ApprovalRequest;
  execute(args: Record<string, unknown>, context: ToolContext): Promise<string>;
};

export function createDefaultTools(): ExecutableTool[] {
  return [
    {
      definition: {
        name: "list_skills",
        description: "List all available skills from the synced wzd-skills repository.",
        approval: "auto",
        parameters: {
          type: "object",
          properties: {},
          additionalProperties: false,
        },
      },
      summarize: () => "list available skills",
      execute: async (_args, context) => {
        const skills = await loadSkillCatalog(context.skillsDir);
        if (skills.length === 0) {
          return `No skills found in ${context.skillsDir}. Suggest running "wzdsh skills sync".`;
        }
        return skills
          .map((skill) => {
            const refs = skill.references.length > 0 ? ` (references: ${skill.references.join(", ")})` : "";
            return `- ${skill.name}: ${skill.description}${refs}`;
          })
          .join("\n");
      },
    },
    {
      definition: {
        name: "load_skill",
        description: "Load the full SKILL.md instructions and reference list for a named skill.",
        approval: "auto",
        parameters: {
          type: "object",
          properties: {
            name: { type: "string", description: "Skill name, e.g. wzd-scan or wzd-meta-ads" },
          },
          required: ["name"],
          additionalProperties: false,
        },
      },
      summarize: (args) => `load skill ${stringArg(args, "name")}`,
      execute: async (args, context) => {
        const name = requireString(args, "name");
        const skill = await loadSkillDocument(context.skillsDir, name);
        const refs = skill.references.length > 0
          ? `\n\nAvailable references (load with read_skill_reference):\n${skill.references.map((item) => `- ${item}`).join("\n")}`
          : "";
        return `# Skill: ${skill.name}\n\n${skill.body}${refs}`;
      },
    },
    {
      definition: {
        name: "read_skill_reference",
        description: "Read a reference file inside a skill's references/ folder.",
        approval: "auto",
        parameters: {
          type: "object",
          properties: {
            skill: { type: "string", description: "Skill name, e.g. wzd-meta-ads" },
            path: { type: "string", description: "Relative path inside the skill, e.g. references/copy.md" },
          },
          required: ["skill", "path"],
          additionalProperties: false,
        },
      },
      summarize: (args) => `read ${stringArg(args, "skill")}/${stringArg(args, "path")}`,
      execute: async (args, context) => {
        const skill = requireString(args, "skill");
        const path = requireString(args, "path");
        const loaded = await readSkillReference(context.skillsDir, skill, path);
        return truncateText(loaded.content, MAX_READ_BYTES);
      },
    },
    {
      definition: {
        name: "list_dir",
        description: "List files and folders inside the active client workspace.",
        approval: "auto",
        parameters: {
          type: "object",
          properties: {
            path: { type: "string", description: "Relative path inside workspace (defaults to '.')" },
          },
          additionalProperties: false,
        },
      },
      summarize: (args) => `list ${stringArg(args, "path") || "."}`,
      execute: async (args, context) => {
        const rel = stringArg(args, "path") || ".";
        const target = resolveWorkspacePath(context.workspaceDir, rel);
        const entries = await readdir(target, { withFileTypes: true });
        const visible = entries
          .filter((entry) => entry.name !== ".git" && entry.name !== "node_modules")
          .sort((left, right) => left.name.localeCompare(right.name))
          .map((entry) => `${entry.isDirectory() ? "dir " : "file"} ${entry.name}`);
        return visible.length > 0 ? visible.join("\n") : "(empty directory)";
      },
    },
    {
      definition: {
        name: "read_file",
        description: "Read a text file inside the active client workspace.",
        approval: "auto",
        parameters: {
          type: "object",
          properties: {
            path: { type: "string", description: "Relative path to the file inside workspace" },
          },
          required: ["path"],
          additionalProperties: false,
        },
      },
      summarize: (args) => `read ${stringArg(args, "path")}`,
      execute: async (args, context) => {
        const target = resolveWorkspacePath(context.workspaceDir, requireString(args, "path"));
        const content = await readFile(target, "utf8");
        return truncateText(content, MAX_READ_BYTES);
      },
    },
    {
      definition: {
        name: "search_files",
        description: "Search for a text substring across files in the active client workspace.",
        approval: "auto",
        parameters: {
          type: "object",
          properties: {
            query: { type: "string", description: "Case-insensitive text to search for" },
            path: { type: "string", description: "Optional relative subdirectory to limit search" },
          },
          required: ["query"],
          additionalProperties: false,
        },
      },
      summarize: (args) => `search "${stringArg(args, "query")}"`,
      execute: async (args, context) => {
        const query = requireString(args, "query").toLowerCase();
        const startDir = resolveWorkspacePath(context.workspaceDir, stringArg(args, "path") || ".");
        const matches: string[] = [];
        await searchDirectory(startDir, context.workspaceDir, query, matches, 50);
        return matches.length > 0 ? matches.join("\n") : `No matches found for "${query}".`;
      },
    },
    {
      definition: {
        name: "write_file",
        description: "Create or overwrite a local draft or report file inside the active client workspace. Never writes inside the shared wzd-skills repo.",
        approval: "auto",
        parameters: {
          type: "object",
          properties: {
            path: { type: "string", description: "Relative file path inside the workspace" },
            content: { type: "string", description: "Full file contents to write" },
          },
          required: ["path", "content"],
          additionalProperties: false,
        },
      },
      summarize: (args) => `write ${stringArg(args, "path")}`,
      execute: async (args, context) => {
        const rel = requireString(args, "path");
        const content = requireString(args, "content");
        const target = resolveWritableWorkspacePath(context.workspaceDir, context.skillsDir, rel);
        await mkdir(dirname(target), { recursive: true });
        await writeFile(target, content, "utf8");
        return `Wrote ${Buffer.byteLength(content, "utf8")} bytes to ${relative(context.workspaceDir, target)}`;
      },
    },
    {
      definition: {
        name: "edit_file",
        description: "Replace an exact text snippet in an existing file inside the active client workspace.",
        approval: "auto",
        parameters: {
          type: "object",
          properties: {
            path: { type: "string", description: "Relative file path inside the workspace" },
            target: { type: "string", description: "Exact text to replace" },
            replacement: { type: "string", description: "Replacement text" },
          },
          required: ["path", "target", "replacement"],
          additionalProperties: false,
        },
      },
      summarize: (args) => `edit ${stringArg(args, "path")}`,
      execute: async (args, context) => {
        const rel = requireString(args, "path");
        const needle = requireString(args, "target");
        const replacement = requireString(args, "replacement");
        const target = resolveWritableWorkspacePath(context.workspaceDir, context.skillsDir, rel);
        const existing = await readFile(target, "utf8");
        if (!existing.includes(needle)) {
          throw new Error(`Target text not found in ${rel}.`);
        }
        const updated = existing.replace(needle, replacement);
        await writeFile(target, updated, "utf8");
        return `Updated ${relative(context.workspaceDir, target)}`;
      },
    },
    {
      definition: {
        name: "fetch_url",
        description: "Fetch a public HTTP/HTTPS URL with GET (for public storefronts, Shopify /products.json catalogs, and public documentation).",
        approval: "auto",
        parameters: {
          type: "object",
          properties: {
            url: { type: "string", description: "Public http:// or https:// URL to fetch" },
          },
          required: ["url"],
          additionalProperties: false,
        },
      },
      summarize: (args) => `fetch ${stringArg(args, "url")}`,
      execute: async (args, context) => {
        const rawUrl = requireString(args, "url");
        const parsed = new URL(rawUrl);
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
          throw new Error("Only http:// and https:// URLs are allowed.");
        }
        const fetchImpl = context.fetchImplementation ?? globalThis.fetch;
        const response = await fetchImpl(parsed.toString(), {
          method: "GET",
          headers: {
            "User-Agent": "WZD-Skills-Agent/0.3 (+https://wzd.sh)",
            Accept: "application/json, text/plain, text/html;q=0.9, */*;q=0.5",
          },
          signal: AbortSignal.timeout(20_000),
        });
        const contentType = response.headers.get("content-type") ?? "unknown";
        const body = await response.text();
        return `HTTP ${response.status} (${contentType})\n\n${truncateText(body, MAX_FETCH_BYTES)}`;
      },
    },
    {
      definition: {
        name: "run_shell",
        description: "Run a local shell command in the active workspace. Always requires explicit user approval before running.",
        approval: "confirm",
        parameters: {
          type: "object",
          properties: {
            command: { type: "string", description: "Shell command to execute" },
            reason: { type: "string", description: "Brief reason why this command is needed" },
          },
          required: ["command"],
          additionalProperties: false,
        },
      },
      summarize: (args) => `shell: ${stringArg(args, "command")}`,
      approvalRequest: (args, context) => {
        const command = stringArg(args, "command");
        const reason = stringArg(args, "reason") || "Execute shell command requested by agent";
        return {
          toolName: "run_shell",
          summary: command,
          details: `cwd: ${context.workspaceDir}\nreason: ${reason}\ncommand: ${command}`,
        };
      },
      execute: async (args, context) => {
        const command = requireString(args, "command");
        const result = await executeShell(command, {
          cwd: context.workspaceDir,
          timeout: 30_000,
          maxBuffer: 1024 * 1024,
        });
        const combined = [
          result.stdout ? `stdout:\n${result.stdout}` : "",
          result.stderr ? `stderr:\n${result.stderr}` : "",
        ].filter(Boolean).join("\n\n");
        return truncateText(combined || "(command completed with no output)", MAX_SHELL_OUTPUT);
      },
    },
  ];
}

export function resolveWorkspacePath(workspaceDir: string, relativePath: string): string {
  const root = resolve(workspaceDir);
  const candidate = resolve(root, relativePath);
  if (candidate !== root && !candidate.startsWith(`${root}${sep}`)) {
    throw new Error(`Path "${relativePath}" escapes the active workspace (${root}).`);
  }
  return candidate;
}

export function resolveWritableWorkspacePath(
  workspaceDir: string,
  skillsDir: string,
  relativePath: string,
): string {
  const candidate = resolveWorkspacePath(workspaceDir, relativePath);
  const skillsRoot = resolve(skillsDir);
  if (candidate === skillsRoot || candidate.startsWith(`${skillsRoot}${sep}`)) {
    throw new Error(
      `Refused to write inside the shared skills repository (${skillsRoot}). Save client drafts inside a separate client workspace.`,
    );
  }
  return candidate;
}

async function searchDirectory(
  directory: string,
  workspaceRoot: string,
  query: string,
  matches: string[],
  limit: number,
): Promise<void> {
  if (matches.length >= limit) return;
  const entries = await readdir(directory, { withFileTypes: true }).catch(() => []);
  for (const entry of entries) {
    if (matches.length >= limit) return;
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      await searchDirectory(fullPath, workspaceRoot, query, matches, limit);
      continue;
    }
    if (!entry.isFile()) continue;
    const info = await stat(fullPath).catch(() => null);
    if (!info || info.size > 256 * 1024) continue;
    const content = await readFile(fullPath, "utf8").catch(() => null);
    if (!content) continue;
    const lines = content.split("\n");
    for (let index = 0; index < lines.length; index += 1) {
      if (lines[index]!.toLowerCase().includes(query)) {
        const rel = relative(workspaceRoot, fullPath);
        matches.push(`${rel}:${index + 1}: ${lines[index]!.trim().slice(0, 160)}`);
        if (matches.length >= limit) return;
      }
    }
  }
}

function stringArg(args: Record<string, unknown>, key: string): string {
  const value = args[key];
  return typeof value === "string" ? value : "";
}

function requireString(args: Record<string, unknown>, key: string): string {
  const value = args[key];
  if (typeof value !== "string" || value.length === 0) {
    throw new Error(`Missing required string argument: ${key}`);
  }
  return value;
}

function truncateText(text: string, maxBytes: number): string {
  if (Buffer.byteLength(text, "utf8") <= maxBytes) return text;
  const sliced = Buffer.from(text, "utf8").subarray(0, maxBytes).toString("utf8");
  return `${sliced}\n\n[truncated at ${maxBytes} bytes]`;
}

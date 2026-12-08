import { exec } from "node:child_process";
import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, extname, join, relative, resolve, sep } from "node:path";
import { promisify } from "node:util";
import {
  loadSkillCatalog,
  loadSkillDocument,
  readSkillReference,
  type ApprovalRequest,
  type ImageAttachment,
  type ImageMimeType,
  type ToolDefinition,
} from "../../agent-core/src";
import type { FetchLike } from "./provider-client";

const executeShell = promisify(exec);

const MAX_READ_BYTES = 64 * 1024;
const MAX_IMAGE_BYTES = 6 * 1024 * 1024;
const MAX_FETCH_BYTES = 120 * 1024;
const MAX_SHELL_OUTPUT = 16 * 1024;

export type ToolExecutionOutput = string | {
  text: string;
  images?: ImageAttachment[];
};

export type ToolContext = {
  workspaceDir: string;
  skillsDir: string;
  assetsDir?: string | null;
  fetchImplementation?: FetchLike;
};

export type ExecutableTool = {
  definition: ToolDefinition;
  summarize(args: Record<string, unknown>): string;
  approvalRequest?(args: Record<string, unknown>, context: ToolContext): ApprovalRequest;
  execute(args: Record<string, unknown>, context: ToolContext): Promise<ToolExecutionOutput>;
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
      summarize: () => "all skills",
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
      summarize: (args) => stringArg(args, "name"),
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
      summarize: (args) => `${stringArg(args, "skill")}/${stringArg(args, "path")}`,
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
        description: "List files and folders inside the active client workspace (or mounted read-only assets directory when source='assets').",
        approval: "auto",
        parameters: {
          type: "object",
          properties: {
            path: { type: "string", description: "Relative path inside directory (defaults to '.')" },
            source: { type: "string", enum: ["workspace", "assets"], description: "Which directory to inspect (defaults to workspace)" },
          },
          additionalProperties: false,
        },
      },
      summarize: (args) => {
        const source = stringArg(args, "source");
        const path = stringArg(args, "path") || ".";
        return source === "assets" ? `assets:${path}` : path;
      },
      execute: async (args, context) => {
        const root = resolveReadableRoot(context, stringArg(args, "source") || "workspace");
        const rel = stringArg(args, "path") || ".";
        const target = resolveScopedPath(root, rel, stringArg(args, "source") === "assets" ? "assets directory" : "workspace");
        const entries = await readdir(target, { withFileTypes: true });
        const visible = entries
          .filter((entry) => entry.name !== ".git" && entry.name !== "node_modules" && entry.name !== ".DS_Store")
          .sort((left, right) => left.name.localeCompare(right.name))
          .map((entry) => `${entry.isDirectory() ? "dir " : "file"} ${entry.name}`);
        return visible.length > 0 ? visible.join("\n") : "(empty directory)";
      },
    },
    {
      definition: {
        name: "read_file",
        description: "Read a UTF-8 text file inside the active client workspace or mounted read-only assets directory.",
        approval: "auto",
        parameters: {
          type: "object",
          properties: {
            path: { type: "string", description: "Relative path to the file" },
            source: { type: "string", enum: ["workspace", "assets"], description: "Read from workspace (default) or read-only assets directory" },
          },
          required: ["path"],
          additionalProperties: false,
        },
      },
      summarize: (args) => {
        const source = stringArg(args, "source");
        const path = stringArg(args, "path");
        return source === "assets" ? `assets:${path}` : path;
      },
      execute: async (args, context) => {
        const source = stringArg(args, "source") || "workspace";
        const root = resolveReadableRoot(context, source);
        const target = resolveScopedPath(root, requireString(args, "path"), source === "assets" ? "assets directory" : "workspace");
        const content = await readFile(target, "utf8");
        return truncateText(content, MAX_READ_BYTES);
      },
    },
    {
      definition: {
        name: "inspect_image",
        description: "Inspect a PNG, JPEG, WebP, or GIF image (product photo, ad creative, screenshot) from the workspace or mounted read-only assets directory.",
        approval: "auto",
        parameters: {
          type: "object",
          properties: {
            path: { type: "string", description: "Relative path to the image file (.png, .jpg, .jpeg, .webp, .gif)" },
            source: { type: "string", enum: ["workspace", "assets"], description: "Read from workspace (default) or read-only assets directory" },
          },
          required: ["path"],
          additionalProperties: false,
        },
      },
      summarize: (args) => {
        const source = stringArg(args, "source");
        const path = stringArg(args, "path");
        return source === "assets" ? `assets:${path}` : path;
      },
      execute: async (args, context) => {
        const source = stringArg(args, "source") || "workspace";
        const root = resolveReadableRoot(context, source);
        const rel = requireString(args, "path");
        const target = resolveScopedPath(root, rel, source === "assets" ? "assets directory" : "workspace");
        const mimeType = detectImageMimeType(target);
        if (!mimeType) {
          throw new Error(`Unsupported image extension for "${rel}". Supported: .png, .jpg, .jpeg, .webp, .gif`);
        }
        const info = await stat(target);
        if (!info.isFile()) {
          throw new Error(`Path is not a file: ${rel}`);
        }
        if (info.size > MAX_IMAGE_BYTES) {
          throw new Error(`Image "${rel}" is ${(info.size / (1024 * 1024)).toFixed(1)} MB, exceeding the 6 MB vision limit.`);
        }
        const bytes = await readFile(target);
        return {
          text: `Loaded image ${rel} (${mimeType}, ${Math.round(info.size / 1024)} KB) from ${source}.`,
          images: [{
            mimeType,
            base64: bytes.toString("base64"),
            label: rel,
          }],
        };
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
      summarize: (args) => `"${stringArg(args, "query")}"`,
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
        description: "Create or overwrite a local draft or report file inside the active client workspace. Never writes inside the shared wzd-skills repo or read-only assets mount.",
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
      summarize: (args) => stringArg(args, "path"),
      execute: async (args, context) => {
        const rel = requireString(args, "path");
        const content = requireString(args, "content");
        const target = resolveWritableWorkspacePath(context.workspaceDir, context.skillsDir, rel, context.assetsDir);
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
      summarize: (args) => stringArg(args, "path"),
      execute: async (args, context) => {
        const rel = requireString(args, "path");
        const needle = requireString(args, "target");
        const replacement = requireString(args, "replacement");
        const target = resolveWritableWorkspacePath(context.workspaceDir, context.skillsDir, rel, context.assetsDir);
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
      summarize: (args) => stringArg(args, "url"),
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
      summarize: (args) => stringArg(args, "command"),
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

export function detectImageMimeType(filePath: string): ImageMimeType | null {
  const ext = extname(filePath).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".webp") return "image/webp";
  if (ext === ".gif") return "image/gif";
  return null;
}

function resolveReadableRoot(context: ToolContext, source: string): string {
  if (source === "assets") {
    if (!context.assetsDir) {
      throw new Error("No read-only assets directory is mounted. Pass --assets <dir> or pick an Assets folder.");
    }
    return resolve(context.assetsDir);
  }
  return resolve(context.workspaceDir);
}

export function resolveScopedPath(rootDir: string, relativePath: string, label: string): string {
  const root = resolve(rootDir);
  const candidate = resolve(root, relativePath);
  if (candidate !== root && !candidate.startsWith(`${root}${sep}`)) {
    throw new Error(`Path "${relativePath}" escapes the active ${label} (${root}).`);
  }
  return candidate;
}

export function resolveWorkspacePath(workspaceDir: string, relativePath: string): string {
  return resolveScopedPath(workspaceDir, relativePath, "workspace");
}

export function resolveWritableWorkspacePath(
  workspaceDir: string,
  skillsDir: string,
  relativePath: string,
  assetsDir?: string | null,
): string {
  const candidate = resolveWorkspacePath(workspaceDir, relativePath);
  const skillsRoot = resolve(skillsDir);
  if (candidate === skillsRoot || candidate.startsWith(`${skillsRoot}${sep}`)) {
    throw new Error(
      `Refused to write inside the shared skills repository (${skillsRoot}). Save client drafts inside a separate client workspace.`,
    );
  }
  if (assetsDir) {
    const assetsRoot = resolve(assetsDir);
    if (candidate === assetsRoot || candidate.startsWith(`${assetsRoot}${sep}`)) {
      throw new Error(
        `Refused to write inside the read-only assets directory (${assetsRoot}). Save drafts in the workspace instead.`,
      );
    }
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

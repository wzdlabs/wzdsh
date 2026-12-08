import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative, resolve, sep } from "node:path";

export type SkillSummary = {
  name: string;
  description: string;
  directory: string;
  skillFilePath: string;
  references: string[];
};

export type SkillDocument = SkillSummary & {
  body: string;
  raw: string;
};

export function parseSkillFrontmatter(markdown: string): {
  name: string | null;
  description: string | null;
  body: string;
} {
  const normalized = markdown.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { name: null, description: null, body: normalized.trim() };
  }

  const endIndex = normalized.indexOf("\n---\n", 4);
  const altEndIndex = endIndex === -1 && normalized.endsWith("\n---")
    ? normalized.length - 4
    : endIndex;

  if (altEndIndex === -1) {
    return { name: null, description: null, body: normalized.trim() };
  }

  const header = normalized.slice(4, altEndIndex);
  const body = normalized.slice(altEndIndex + 5).trim();
  const fields = parseSimpleYaml(header);

  return {
    name: fields.name?.trim() || null,
    description: fields.description?.trim() || null,
    body,
  };
}

function parseSimpleYaml(header: string): Record<string, string> {
  const lines = header.split("\n");
  const result: Record<string, string> = {};
  let index = 0;

  while (index < lines.length) {
    const line = lines[index] ?? "";
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) {
      index += 1;
      continue;
    }

    const key = match[1]!;
    const rawValue = match[2]!.trim();

    if (rawValue === ">" || rawValue === ">-" || rawValue === "|" || rawValue === "|-") {
      const folded = rawValue.startsWith(">");
      const blockLines: string[] = [];
      index += 1;
      while (index < lines.length) {
        const nextLine = lines[index] ?? "";
        if (nextLine.trim() === "") {
          blockLines.push("");
          index += 1;
          continue;
        }
        if (!/^[ \t]+/.test(nextLine)) break;
        blockLines.push(nextLine.trim());
        index += 1;
      }
      result[key] = folded
        ? foldYamlLines(blockLines)
        : blockLines.join("\n").trim();
      continue;
    }

    result[key] = stripQuotes(rawValue);
    index += 1;
  }

  return result;
}

function foldYamlLines(lines: string[]): string {
  const paragraphs: string[] = [];
  let current: string[] = [];
  for (const line of lines) {
    if (line === "") {
      if (current.length > 0) {
        paragraphs.push(current.join(" "));
        current = [];
      }
    } else {
      current.push(line);
    }
  }
  if (current.length > 0) paragraphs.push(current.join(" "));
  return paragraphs.join("\n\n").trim();
}

function stripQuotes(value: string): string {
  if (
    (value.startsWith('"') && value.endsWith('"'))
    || (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

export async function loadSkillCatalog(skillsDir: string): Promise<SkillSummary[]> {
  const root = resolve(skillsDir);
  let entries;
  try {
    entries = await readdir(root, { withFileTypes: true });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      return [];
    }
    throw error;
  }

  const skills: SkillSummary[] = [];
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
    const directory = join(root, entry.name);
    const skillFilePath = join(directory, "SKILL.md");
    try {
      const raw = await readFile(skillFilePath, "utf8");
      const parsed = parseSkillFrontmatter(raw);
      const references = await listSkillReferences(directory);
      skills.push({
        name: parsed.name ?? entry.name,
        description: parsed.description ?? "No description provided.",
        directory,
        skillFilePath,
        references,
      });
    } catch (error) {
      if (error instanceof Error && "code" in error && error.code === "ENOENT") {
        continue;
      }
      throw error;
    }
  }

  return skills.sort((left, right) => left.name.localeCompare(right.name));
}

export async function loadSkillDocument(skillsDir: string, skillName: string): Promise<SkillDocument> {
  const catalog = await loadSkillCatalog(skillsDir);
  const normalized = skillName.trim().toLowerCase();
  const match = catalog.find((skill) => skill.name.toLowerCase() === normalized);
  if (!match) {
    const available = catalog.map((skill) => skill.name).join(", ");
    throw new Error(
      available
        ? `Unknown skill "${skillName}". Available skills: ${available}`
        : `No skills found in ${skillsDir}. Run "wzdsh skills sync" first.`,
    );
  }

  const raw = await readFile(match.skillFilePath, "utf8");
  const parsed = parseSkillFrontmatter(raw);
  return {
    ...match,
    body: parsed.body,
    raw,
  };
}

export async function readSkillReference(
  skillsDir: string,
  skillName: string,
  referencePath: string,
): Promise<{ path: string; content: string }> {
  const skill = await loadSkillDocument(skillsDir, skillName);
  const cleaned = referencePath.trim().replace(/^\/+/, "");
  const candidate = resolve(skill.directory, cleaned);
  const allowedPrefix = `${resolve(skill.directory)}${sep}`;

  if (!candidate.startsWith(allowedPrefix)) {
    throw new Error(`Reference path must stay inside the ${skill.name} skill directory.`);
  }

  const fileStat = await stat(candidate).catch(() => null);
  if (!fileStat || !fileStat.isFile()) {
    const available = skill.references.length > 0 ? skill.references.join(", ") : "none";
    throw new Error(`Reference not found: ${cleaned}. Available references for ${skill.name}: ${available}`);
  }

  const content = await readFile(candidate, "utf8");
  return {
    path: relative(skill.directory, candidate).split(sep).join("/"),
    content,
  };
}

async function listSkillReferences(skillDirectory: string): Promise<string[]> {
  const referencesDir = join(skillDirectory, "references");
  const found: string[] = [];

  async function walk(directory: string): Promise<void> {
    let entries;
    try {
      entries = await readdir(directory, { withFileTypes: true });
    } catch (error) {
      if (error instanceof Error && "code" in error && error.code === "ENOENT") return;
      throw error;
    }

    for (const entry of entries) {
      if (entry.name.startsWith(".")) continue;
      const fullPath = join(directory, entry.name);
      if (entry.isDirectory()) {
        await walk(fullPath);
      } else if (entry.isFile()) {
        found.push(relative(skillDirectory, fullPath).split(sep).join("/"));
      }
    }
  }

  await walk(referencesDir);
  return found.sort();
}

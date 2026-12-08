import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { z } from "zod";

export const DEFAULT_SKILLS_REPO = "https://github.com/wzdlabs/wzd-skills.git";
export const DEFAULT_SKILLS_BRANCH = "main";

export const SkillsSourceConfigSchema = z.object({
  schemaVersion: z.literal(1),
  repoUrl: z.string().min(1).default(DEFAULT_SKILLS_REPO),
  branch: z.string().min(1).default(DEFAULT_SKILLS_BRANCH),
  localPath: z.string().min(1).nullable().default(null),
  lastSyncedAt: z.string().datetime().nullable().default(null),
}).strict();

export type SkillsSourceConfig = z.infer<typeof SkillsSourceConfigSchema>;

export function defaultSkillsSourceConfig(): SkillsSourceConfig {
  return {
    schemaVersion: 1,
    repoUrl: DEFAULT_SKILLS_REPO,
    branch: DEFAULT_SKILLS_BRANCH,
    localPath: null,
    lastSyncedAt: null,
  };
}

export class FileSkillsSourceRepository {
  constructor(private readonly filePath: string) {}

  async load(): Promise<SkillsSourceConfig> {
    try {
      const raw = await readFile(this.filePath, "utf8");
      return SkillsSourceConfigSchema.parse(JSON.parse(raw));
    } catch (error) {
      if (error instanceof Error && "code" in error && error.code === "ENOENT") {
        return defaultSkillsSourceConfig();
      }
      throw error;
    }
  }

  async save(config: SkillsSourceConfig): Promise<void> {
    const validated = SkillsSourceConfigSchema.parse(config);
    await mkdir(dirname(this.filePath), { recursive: true });
    const temporary = `${this.filePath}.${randomUUID()}.tmp`;
    await writeFile(temporary, `${JSON.stringify(validated, null, 2)}\n`, { encoding: "utf8", mode: 0o600 });
    await rename(temporary, this.filePath);
  }
}

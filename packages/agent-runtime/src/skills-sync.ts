import { execFile } from "node:child_process";
import { mkdir, stat } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { promisify } from "node:util";
import {
  DEFAULT_SKILLS_BRANCH,
  DEFAULT_SKILLS_REPO,
  FileSkillsSourceRepository,
  loadSkillCatalog,
  type SkillSummary,
  type SkillsSourceConfig,
} from "../../agent-core/src";

const executeFile = promisify(execFile);

export type ResolvedSkillsLocation = {
  directory: string;
  source: "flag" | "env" | "local-config" | "managed-sync";
  config: SkillsSourceConfig;
};

export type SkillsSyncResult = {
  action: "cloned" | "updated";
  directory: string;
  repoUrl: string;
  branch: string;
  commit: string | null;
  skills: SkillSummary[];
};

export async function resolveSkillsLocation(options: {
  wzdRoot: string;
  overrideDir?: string;
  environment?: Readonly<Record<string, string | undefined>>;
}): Promise<ResolvedSkillsLocation> {
  const repository = new FileSkillsSourceRepository(join(options.wzdRoot, "skills.json"));
  const config = await repository.load();
  const environment = options.environment ?? process.env;

  if (options.overrideDir?.trim()) {
    return { directory: resolve(options.overrideDir.trim()), source: "flag", config };
  }
  const envDir = environment.WZD_SKILLS_DIR?.trim();
  if (envDir) {
    return { directory: resolve(envDir), source: "env", config };
  }
  if (config.localPath?.trim()) {
    return { directory: resolve(config.localPath.trim()), source: "local-config", config };
  }
  return {
    directory: join(options.wzdRoot, "skills"),
    source: "managed-sync",
    config,
  };
}

export async function syncSkillsRepo(options: {
  wzdRoot: string;
  repoUrl?: string;
  branch?: string;
  targetDir?: string;
}): Promise<SkillsSyncResult> {
  const repository = new FileSkillsSourceRepository(join(options.wzdRoot, "skills.json"));
  const current = await repository.load();
  const repoUrl = options.repoUrl?.trim() || current.repoUrl || DEFAULT_SKILLS_REPO;
  const branch = options.branch?.trim() || current.branch || DEFAULT_SKILLS_BRANCH;
  const targetDir = resolve(options.targetDir ?? join(options.wzdRoot, "skills"));
  const gitMarker = await stat(join(targetDir, ".git")).catch(() => null);

  let action: "cloned" | "updated";

  if (gitMarker) {
    const status = await runGit(["status", "--porcelain"], targetDir);
    if (status.trim()) {
      throw new Error(
        `Skills directory ${targetDir} has uncommitted local changes. Commit or clean them before syncing.`,
      );
    }
    await runGit(["remote", "set-url", "origin", repoUrl], targetDir);
    await runGit(["fetch", "origin", branch], targetDir);
    await runGit(["checkout", branch], targetDir);
    await runGit(["pull", "--ff-only", "origin", branch], targetDir);
    action = "updated";
  } else {
    const existing = await stat(targetDir).catch(() => null);
    if (existing) {
      throw new Error(
        `${targetDir} already exists and is not a git repository. Remove it or pass --skills-dir to use a local checkout.`,
      );
    }
    await mkdir(dirname(targetDir), { recursive: true });
    await cloneSkillsRepo(repoUrl, branch, targetDir);
    action = "cloned";
  }

  const commit = await runGit(["rev-parse", "--short", "HEAD"], targetDir)
    .then((value) => value.trim() || null)
    .catch(() => null);
  const skills = await loadSkillCatalog(targetDir);

  await repository.save({
    schemaVersion: 1,
    repoUrl,
    branch,
    localPath: current.localPath,
    lastSyncedAt: new Date().toISOString(),
  });

  return {
    action,
    directory: targetDir,
    repoUrl,
    branch,
    commit,
    skills,
  };
}

async function cloneSkillsRepo(repoUrl: string, branch: string, targetDir: string): Promise<void> {
  try {
    await runGit(["clone", "--branch", branch, "--single-branch", repoUrl, targetDir]);
  } catch (gitError) {
    const githubSlug = extractGitHubSlug(repoUrl);
    if (!githubSlug) throw gitError;
    try {
      await executeFile("gh", ["repo", "clone", githubSlug, targetDir, "--", "--branch", branch, "--single-branch"]);
    } catch {
      const detail = gitError instanceof Error ? gitError.message : String(gitError);
      throw new Error(
        `Could not clone ${repoUrl}. Ensure your git or gh CLI has access to the repository.\n${detail}`,
      );
    }
  }
}

function extractGitHubSlug(repoUrl: string): string | null {
  const httpsMatch = repoUrl.match(/^https:\/\/github\.com\/([^/]+\/[^/]+?)(?:\.git)?\/?$/i);
  if (httpsMatch) return httpsMatch[1]!;
  const sshMatch = repoUrl.match(/^git@github\.com:([^/]+\/[^/]+?)(?:\.git)?$/i);
  if (sshMatch) return sshMatch[1]!;
  return null;
}

async function runGit(args: string[], cwd?: string): Promise<string> {
  try {
    const result = await executeFile("git", args, { cwd });
    return result.stdout;
  } catch (error) {
    const stderr = error && typeof error === "object" && "stderr" in error
      ? String((error as { stderr?: unknown }).stderr ?? "").trim()
      : "";
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(stderr || message);
  }
}

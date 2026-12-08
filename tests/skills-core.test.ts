import { describe, expect, test } from "bun:test";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  loadSkillCatalog,
  loadSkillDocument,
  parseSkillFrontmatter,
  readSkillReference,
} from "../packages/agent-core/src";
import { resolveWritableWorkspacePath } from "../packages/agent-runtime/src";

describe("wzd-skills loader and boundaries", () => {
  test("parses single-line and folded YAML frontmatter used in wzd-skills", () => {
    const markdown = `---
name: wzd-email-audit
description: >-
  Audit a DTC brand's Klaviyo email program
  in the Value Flywheel order.
---
# wzd-email-audit

Read only by default.
`;

    const parsed = parseSkillFrontmatter(markdown);
    expect(parsed.name).toBe("wzd-email-audit");
    expect(parsed.description).toBe("Audit a DTC brand's Klaviyo email program in the Value Flywheel order.");
    expect(parsed.body).toContain("# wzd-email-audit");
  });

  test("discovers skills, loads SKILL.md, reads references, and blocks path traversal", async () => {
    const root = await mkdtemp(join(tmpdir(), "wzd-skills-test-"));
    try {
      await mkdir(join(root, "wzd-meta-ads", "references"), { recursive: true });
      await writeFile(
        join(root, "wzd-meta-ads", "SKILL.md"),
        "---\nname: wzd-meta-ads\ndescription: Research and draft Meta ads.\n---\n# Meta Ads\nUse references/copy.md.\n",
      );
      await writeFile(join(root, "wzd-meta-ads", "references", "copy.md"), "# Copy workflow\nThree angles.\n");
      await writeFile(join(root, "secret.txt"), "do not escape");

      const catalog = await loadSkillCatalog(root);
      expect(catalog).toHaveLength(1);
      expect(catalog[0]?.name).toBe("wzd-meta-ads");
      expect(catalog[0]?.references).toEqual(["references/copy.md"]);

      const doc = await loadSkillDocument(root, "wzd-meta-ads");
      expect(doc.body).toContain("Use references/copy.md.");

      const ref = await readSkillReference(root, "wzd-meta-ads", "references/copy.md");
      expect(ref.content).toContain("Three angles.");

      await expect(readSkillReference(root, "wzd-meta-ads", "../secret.txt")).rejects.toThrow("must stay inside");
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  test("refuses writing client drafts inside the shared skills repo, read-only assets mount, or outside workspace", async () => {
    const root = await mkdtemp(join(tmpdir(), "wzd-boundary-test-"));
    const workspace = join(root, "client-workspace");
    const skills = join(root, "client-workspace", "shared-skills");
    const assets = join(root, "client-workspace", "brand-assets");
    try {
      await mkdir(skills, { recursive: true });
      await mkdir(assets, { recursive: true });
      expect(resolveWritableWorkspacePath(workspace, skills, "drafts/audit.md", assets)).toBe(join(workspace, "drafts", "audit.md"));
      expect(() => resolveWritableWorkspacePath(workspace, skills, "shared-skills/wzd-scan/output.md", assets)).toThrow("Refused to write inside the shared skills repository");
      expect(() => resolveWritableWorkspacePath(workspace, skills, "brand-assets/logo.png", assets)).toThrow("Refused to write inside the read-only assets directory");
      expect(() => resolveWritableWorkspacePath(workspace, skills, "../outside.md", assets)).toThrow("escapes the active workspace");
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
});

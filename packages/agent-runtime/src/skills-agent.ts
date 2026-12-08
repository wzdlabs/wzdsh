import {
  loadSkillCatalog,
  loadSkillDocument,
  type AgentEventSink,
  type AgentUsage,
  type ApprovalHandler,
  type ConversationMessage,
  type ImageAttachment,
  type SkillDocument,
  type SkillSummary,
} from "../../agent-core/src";
import type { FetchLike, ProviderClient } from "./provider-client";
import { createDefaultTools, type ExecutableTool, type ToolExecutionOutput } from "./workspace-tools";

export type SkillsAgentOptions = {
  client: ProviderClient;
  workspaceDir: string;
  skillsDir: string;
  assetsDir?: string | null;
  activeSkill?: SkillDocument | null;
  tools?: ExecutableTool[];
  extraTools?: ExecutableTool[];
  approve?: ApprovalHandler;
  events?: AgentEventSink;
  fetchImplementation?: FetchLike;
  maxToolRounds?: number;
};

export type SkillsAgentTurnResult = {
  content: string;
  usage: AgentUsage;
  toolCallsExecuted: number;
};

export class SkillsAgent {
  private readonly history: ConversationMessage[] = [];
  private readonly tools: ExecutableTool[];
  private activeSkill: SkillDocument | null;
  private client: ProviderClient;
  private workspaceDir: string;
  private assetsDir: string | null;

  constructor(private readonly options: SkillsAgentOptions) {
    this.client = options.client;
    this.activeSkill = options.activeSkill ?? null;
    this.workspaceDir = options.workspaceDir;
    this.assetsDir = options.assetsDir ?? null;
    this.tools = options.tools ?? [...createDefaultTools(), ...(options.extraTools ?? [])];
  }

  getActiveSkill(): SkillDocument | null {
    return this.activeSkill;
  }

  getClient(): ProviderClient {
    return this.client;
  }

  setClient(client: ProviderClient): void {
    this.client = client;
  }

  setWorkspaceDir(workspaceDir: string): void {
    this.workspaceDir = workspaceDir;
  }

  setAssetsDir(assetsDir: string | null): void {
    this.assetsDir = assetsDir;
  }

  async activateSkill(skillName: string): Promise<SkillDocument> {
    const document = await loadSkillDocument(this.options.skillsDir, skillName);
    this.activeSkill = document;
    return document;
  }

  clearSkill(): void {
    this.activeSkill = null;
  }

  clearHistory(): void {
    this.history.length = 0;
  }

  async send(userMessage: string, attachments?: ImageAttachment[]): Promise<SkillsAgentTurnResult> {
    const catalog = await loadSkillCatalog(this.options.skillsDir);
    const systemPrompt = buildSystemPrompt({
      workspaceDir: this.workspaceDir,
      skillsDir: this.options.skillsDir,
      assetsDir: this.assetsDir,
      catalog,
      activeSkill: this.activeSkill,
    });

    this.history.push({
      role: "user",
      content: userMessage,
      images: attachments && attachments.length > 0 ? attachments : undefined,
    });

    const toolMap = new Map(this.tools.map((tool) => [tool.definition.name, tool]));
    const toolDefinitions = this.tools.map((tool) => tool.definition);
    const maxRounds = this.options.maxToolRounds ?? 16;

    const totalUsage: AgentUsage = { inputTokens: 0, outputTokens: 0, totalTokens: 0 };
    let toolCallsExecuted = 0;

    for (let round = 0; round < maxRounds; round += 1) {
      const turn = await this.client.complete({
        systemPrompt,
        messages: this.history,
        tools: toolDefinitions,
      });

      if (turn.usage) {
        totalUsage.inputTokens += turn.usage.inputTokens;
        totalUsage.outputTokens += turn.usage.outputTokens;
        totalUsage.totalTokens += turn.usage.totalTokens;
      }

      this.history.push({
        role: "assistant",
        content: turn.content,
        toolCalls: turn.toolCalls.length > 0 ? turn.toolCalls : undefined,
      });

      if (turn.toolCalls.length === 0) {
        this.trimHistory();
        this.options.events?.emit({
          type: "assistant_message",
          content: turn.content,
          usage: totalUsage.totalTokens > 0 ? totalUsage : undefined,
        });
        return {
          content: turn.content,
          usage: totalUsage,
          toolCallsExecuted,
        };
      }

      for (const call of turn.toolCalls) {
        const tool = toolMap.get(call.name);
        if (!tool) {
          this.history.push({
            role: "tool",
            toolCallId: call.id,
            name: call.name,
            content: `Unknown tool: ${call.name}`,
            isError: true,
          });
          continue;
        }

        const summary = tool.summarize(call.arguments);
        const toolContext = {
          workspaceDir: this.workspaceDir,
          skillsDir: this.options.skillsDir,
          assetsDir: this.assetsDir,
          fetchImplementation: this.options.fetchImplementation,
        };

        this.options.events?.emit({ type: "tool_call", toolName: call.name, summary });

        if (tool.definition.approval === "confirm") {
          const request = tool.approvalRequest
            ? tool.approvalRequest(call.arguments, toolContext)
            : {
                toolName: call.name,
                summary,
                details: JSON.stringify(call.arguments, null, 2),
              };
          const approved = this.options.approve ? await this.options.approve(request) : false;
          if (!approved) {
            this.options.events?.emit({ type: "approval_denied", toolName: call.name, summary });
            this.history.push({
              role: "tool",
              toolCallId: call.id,
              name: call.name,
              content: "User denied approval for this action. Stop and ask the user how they would like to proceed.",
              isError: true,
            });
            continue;
          }
        }

        try {
          const rawOutput: ToolExecutionOutput = await tool.execute(call.arguments, toolContext);
          const normalized = typeof rawOutput === "string"
            ? { text: rawOutput, images: undefined }
            : rawOutput;
          toolCallsExecuted += 1;
          this.options.events?.emit({
            type: "tool_result",
            toolName: call.name,
            summary,
            isError: false,
          });
          this.history.push({
            role: "tool",
            toolCallId: call.id,
            name: call.name,
            content: normalized.text,
            images: normalized.images,
          });
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          this.options.events?.emit({
            type: "tool_result",
            toolName: call.name,
            summary: `${summary} — ${message}`,
            isError: true,
          });
          this.history.push({
            role: "tool",
            toolCallId: call.id,
            name: call.name,
            content: `Tool error: ${message}`,
            isError: true,
          });
        }
      }
    }

    throw new Error(`Agent stopped after reaching the maximum of ${maxRounds} tool rounds.`);
  }

  private trimHistory(): void {
    const maxMessages = 40;
    if (this.history.length <= maxMessages) return;
    let startIndex = this.history.length - maxMessages;
    while (startIndex < this.history.length && this.history[startIndex]?.role !== "user") {
      startIndex += 1;
    }
    if (startIndex > 0 && startIndex < this.history.length) {
      this.history.splice(0, startIndex);
    }
  }
}

function buildSystemPrompt(input: {
  workspaceDir: string;
  skillsDir: string;
  assetsDir: string | null;
  catalog: SkillSummary[];
  activeSkill: SkillDocument | null;
}): string {
  const skillList = input.catalog.length > 0
    ? input.catalog.map((skill) => {
        const refs = skill.references.length > 0 ? ` [references: ${skill.references.join(", ")}]` : "";
        return `- ${skill.name}: ${skill.description}${refs}`;
      }).join("\n")
    : "(No skills synced yet. Tell the user to run `wzdsh skills sync` or set WZD_SKILLS_DIR.)";

  const sections = [
    "You are WZD (wzd.sh), an agent that runs workflows from the independent wzdlabs/wzd-skills repository.",
    "",
    "Operating rules:",
    "- Read and draft locally by default. Never mutate Klaviyo, Shopify, Meta Ads, Notion, or other live external accounts without explicit user approval for that exact client and action.",
    "- Save client-specific outputs, research, and drafts inside the active client workspace, never inside the shared skills repository or read-only assets directory.",
    "- Trace every metric, quote, and recommendation to real observed evidence. Never invent numbers, quotes, or tool results.",
    "- When a task matches a skill in the catalog below and it is not already active, call `load_skill` first and read any needed files via `read_skill_reference`.",
    "- To visually inspect product photos, ad creatives, or screenshots, call `inspect_image` (with `source: 'assets'` if the file is in the mounted assets folder).",
    "- Follow any copy and formatting rules stated inside the active skill.",
    "- Keep responses clear, concise, and action-oriented.",
    "",
    `Active workspace (read/write drafts): ${input.workspaceDir}`,
    input.assetsDir
      ? `Mounted assets folder (read-only): ${input.assetsDir}`
      : "Mounted assets folder: none",
    `Skills repository (read-only): ${input.skillsDir}`,
    "",
    "Available skills:",
    skillList,
  ];

  if (input.activeSkill) {
    const refs = input.activeSkill.references.length > 0
      ? `\nAvailable references for ${input.activeSkill.name} (load with read_skill_reference):\n${input.activeSkill.references.map((item) => `- ${item}`).join("\n")}`
      : "";
    sections.push(
      "",
      `Active skill: ${input.activeSkill.name}`,
      "--- BEGIN ACTIVE SKILL ---",
      input.activeSkill.body,
      refs,
      "--- END ACTIVE SKILL ---",
    );
  }

  return sections.join("\n");
}

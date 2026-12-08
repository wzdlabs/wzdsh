export type AgentUsage = {
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
};

export type ImageMimeType = "image/png" | "image/jpeg" | "image/webp" | "image/gif";

export type ImageAttachment = {
  mimeType: ImageMimeType;
  base64: string;
  label?: string;
};

export type JsonSchema = {
  type: "object";
  properties: Record<string, Record<string, unknown>>;
  required?: string[];
  additionalProperties?: boolean;
};

export type ToolApprovalMode = "auto" | "confirm";

export type ToolDefinition = {
  name: string;
  description: string;
  parameters: JsonSchema;
  approval: ToolApprovalMode;
};

export type ToolCall = {
  id: string;
  name: string;
  arguments: Record<string, unknown>;
};

export type ToolResult = {
  toolCallId: string;
  name: string;
  output: string;
  images?: ImageAttachment[];
  isError?: boolean;
};

export type ConversationMessage =
  | { role: "user"; content: string; images?: ImageAttachment[] }
  | { role: "assistant"; content: string; toolCalls?: ToolCall[] }
  | { role: "tool"; toolCallId: string; name: string; content: string; images?: ImageAttachment[]; isError?: boolean };

export type ApprovalRequest = {
  toolName: string;
  summary: string;
  details: string;
};

export type ApprovalHandler = (request: ApprovalRequest) => Promise<boolean>;

export type AgentEvent =
  | { type: "status"; message: string }
  | { type: "tool_call"; toolName: string; summary: string }
  | { type: "tool_result"; toolName: string; summary: string; isError: boolean }
  | { type: "approval_denied"; toolName: string; summary: string }
  | { type: "assistant_message"; content: string; usage?: AgentUsage };

export interface AgentEventSink {
  emit(event: AgentEvent): void;
}

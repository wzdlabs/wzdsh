import { randomUUID } from "node:crypto";
import { z } from "zod";
import type {
  AgentUsage,
  ConversationMessage,
  ImageAttachment,
  ModelProfile,
  SecretResolver,
  ToolCall,
  ToolDefinition,
} from "../../agent-core/src";

export type FetchLike = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

export type ProviderTurnInput = {
  systemPrompt: string;
  messages: ConversationMessage[];
  tools: ToolDefinition[];
  maxTokens?: number;
};

export type ProviderTurnResult = {
  content: string;
  toolCalls: ToolCall[];
  usage?: AgentUsage;
};

export type ConnectionTestResult = {
  modelAvailable: boolean;
  modelCount: number;
  models: string[];
};

export interface ProviderClient {
  readonly profile: ModelProfile;
  complete(input: ProviderTurnInput): Promise<ProviderTurnResult>;
  testConnection(): Promise<ConnectionTestResult>;
}

export function createProviderClient(
  profile: ModelProfile,
  secrets: SecretResolver,
  fetchImplementation: FetchLike = globalThis.fetch,
): ProviderClient {
  if (profile.transport === "anthropic") {
    return new AnthropicClient(profile, secrets, fetchImplementation);
  }
  if (profile.transport === "gemini") {
    return new GeminiClient(profile, secrets, fetchImplementation);
  }
  return new OpenAICompatibleClient(profile, secrets, fetchImplementation);
}

const OpenAIUsageSchema = z.object({
  prompt_tokens: z.number().int().nonnegative().optional(),
  completion_tokens: z.number().int().nonnegative().optional(),
  input_tokens: z.number().int().nonnegative().optional(),
  output_tokens: z.number().int().nonnegative().optional(),
  total_tokens: z.number().int().nonnegative().optional(),
}).passthrough();

const OpenAIChatCompletionSchema = z.object({
  choices: z.array(z.object({
    message: z.object({
      content: z.string().nullable().optional(),
      tool_calls: z.array(z.object({
        id: z.string(),
        function: z.object({
          name: z.string(),
          arguments: z.string().optional(),
        }).passthrough(),
      }).passthrough()).optional(),
    }).passthrough(),
  }).passthrough()),
  usage: OpenAIUsageSchema.optional(),
}).passthrough();

const OpenAIResponsesSchema = z.object({
  output_text: z.string().optional(),
  output: z.array(z.object({
    type: z.string(),
    call_id: z.string().optional(),
    name: z.string().optional(),
    arguments: z.string().optional(),
    content: z.array(z.object({
      type: z.string(),
      text: z.string().optional(),
    }).passthrough()).optional(),
  }).passthrough()).optional(),
  usage: OpenAIUsageSchema.optional(),
}).passthrough();

const OpenAIModelsSchema = z.object({
  data: z.array(z.object({ id: z.string() }).passthrough()),
}).passthrough();

export class OpenAICompatibleClient implements ProviderClient {
  constructor(
    readonly profile: ModelProfile,
    private readonly secrets: SecretResolver,
    private readonly fetchImplementation: FetchLike = globalThis.fetch,
  ) {
    if (profile.transport !== "openai-compatible") {
      throw new Error(`Unsupported transport for OpenAICompatibleClient: ${profile.transport}`);
    }
  }

  async complete(input: ProviderTurnInput): Promise<ProviderTurnResult> {
    if (this.profile.apiStyle === "responses") {
      return this.completeResponses(input);
    }
    return this.completeChat(input);
  }

  async testConnection(): Promise<ConnectionTestResult> {
    const response = await this.request("/models", { method: "GET" });
    const parsed = OpenAIModelsSchema.parse(await response.json());
    const models = parsed.data.map((model) => model.id);
    return {
      modelAvailable: models.includes(this.profile.model),
      modelCount: models.length,
      models,
    };
  }

  private async completeChat(input: ProviderTurnInput): Promise<ProviderTurnResult> {
    const payload: Record<string, unknown> = {
      model: this.profile.model,
      messages: [
        { role: "system", content: input.systemPrompt },
        ...input.messages.flatMap(toOpenAIChatMessages),
      ],
      max_tokens: input.maxTokens ?? 4096,
    };

    if (input.tools.length > 0) {
      payload.tools = input.tools.map((tool) => ({
        type: "function",
        function: {
          name: tool.name,
          description: tool.description,
          parameters: tool.parameters,
        },
      }));
    }

    const response = await this.request("/chat/completions", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    const parsed = OpenAIChatCompletionSchema.parse(await response.json());
    const message = parsed.choices[0]?.message;
    const content = message?.content?.trim() ?? "";
    const toolCalls: ToolCall[] = (message?.tool_calls ?? []).map((call) => ({
      id: call.id,
      name: call.function.name,
      arguments: parseJsonArguments(call.function.arguments),
    }));

    if (!content && toolCalls.length === 0) {
      throw new Error("The selected model returned neither text nor tool calls.");
    }

    return {
      content,
      toolCalls,
      usage: normalizeOpenAIUsage(parsed.usage),
    };
  }

  private async completeResponses(input: ProviderTurnInput): Promise<ProviderTurnResult> {
    const payload: Record<string, unknown> = {
      model: this.profile.model,
      instructions: input.systemPrompt,
      input: input.messages.flatMap(toOpenAIResponsesItems),
      max_output_tokens: input.maxTokens ?? 4096,
      store: false,
    };

    if (input.tools.length > 0) {
      payload.tools = input.tools.map((tool) => ({
        type: "function",
        name: tool.name,
        description: tool.description,
        parameters: tool.parameters,
      }));
    }

    const response = await this.request("/responses", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    const parsed = OpenAIResponsesSchema.parse(await response.json());
    const content = parsed.output_text?.trim() || parsed.output
      ?.flatMap((item) => item.content ?? [])
      .filter((item) => item.type === "output_text")
      .map((item) => item.text ?? "")
      .join("")
      .trim() || "";

    const toolCalls: ToolCall[] = (parsed.output ?? [])
      .filter((item) => item.type === "function_call" && item.name)
      .map((item) => ({
        id: item.call_id ?? `call_${randomUUID()}`,
        name: item.name!,
        arguments: parseJsonArguments(item.arguments),
      }));

    if (!content && toolCalls.length === 0) {
      throw new Error("The selected model returned neither text nor tool calls.");
    }

    return {
      content,
      toolCalls,
      usage: normalizeOpenAIUsage(parsed.usage),
    };
  }

  private async request(path: string, init: RequestInit): Promise<Response> {
    const key = await resolveRequiredKey(this.profile, this.secrets);
    const headers = new Headers(init.headers);
    headers.set("Content-Type", "application/json");
    if (key) headers.set("Authorization", `Bearer ${key}`);
    if (this.baseUrl().includes("openrouter.ai")) {
      headers.set("HTTP-Referer", "https://wzd.sh");
      headers.set("X-OpenRouter-Title", "WZD");
    }
    return fetchWithRetry(this.fetchImplementation, `${this.baseUrl()}${path}`, { ...init, headers });
  }

  private baseUrl(): string {
    return (this.profile.baseUrl ?? "https://api.openai.com/v1").replace(/\/$/, "");
  }
}

const AnthropicMessageSchema = z.object({
  content: z.array(z.object({
    type: z.string(),
    text: z.string().optional(),
    id: z.string().optional(),
    name: z.string().optional(),
    input: z.record(z.string(), z.unknown()).optional(),
  }).passthrough()),
  usage: z.object({
    input_tokens: z.number().int().nonnegative().optional(),
    output_tokens: z.number().int().nonnegative().optional(),
  }).passthrough().optional(),
}).passthrough();

const AnthropicModelsSchema = z.object({
  data: z.array(z.object({ id: z.string() }).passthrough()),
}).passthrough();

export class AnthropicClient implements ProviderClient {
  constructor(
    readonly profile: ModelProfile,
    private readonly secrets: SecretResolver,
    private readonly fetchImplementation: FetchLike = globalThis.fetch,
  ) {
    if (profile.transport !== "anthropic") {
      throw new Error(`Unsupported transport for AnthropicClient: ${profile.transport}`);
    }
  }

  async complete(input: ProviderTurnInput): Promise<ProviderTurnResult> {
    const payload: Record<string, unknown> = {
      model: this.profile.model,
      max_tokens: input.maxTokens ?? 4096,
      system: input.systemPrompt,
      messages: toAnthropicMessages(input.messages),
    };

    if (input.tools.length > 0) {
      payload.tools = input.tools.map((tool) => ({
        name: tool.name,
        description: tool.description,
        input_schema: tool.parameters,
      }));
    }

    const response = await this.request("/messages", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    const parsed = AnthropicMessageSchema.parse(await response.json());
    const content = parsed.content
      .filter((block) => block.type === "text" && typeof block.text === "string")
      .map((block) => block.text!)
      .join("\n")
      .trim();
    const toolCalls: ToolCall[] = parsed.content
      .filter((block) => block.type === "tool_use" && block.name)
      .map((block) => ({
        id: block.id ?? `toolu_${randomUUID()}`,
        name: block.name!,
        arguments: block.input ?? {},
      }));

    if (!content && toolCalls.length === 0) {
      throw new Error("Anthropic returned neither text nor tool calls.");
    }

    const inputTokens = parsed.usage?.input_tokens ?? 0;
    const outputTokens = parsed.usage?.output_tokens ?? 0;
    return {
      content,
      toolCalls,
      usage: parsed.usage
        ? { inputTokens, outputTokens, totalTokens: inputTokens + outputTokens }
        : undefined,
    };
  }

  async testConnection(): Promise<ConnectionTestResult> {
    const response = await this.request("/models", { method: "GET" });
    const parsed = AnthropicModelsSchema.parse(await response.json());
    const models = parsed.data.map((model) => model.id);
    return {
      modelAvailable: models.includes(this.profile.model),
      modelCount: models.length,
      models,
    };
  }

  private async request(path: string, init: RequestInit): Promise<Response> {
    const key = await resolveRequiredKey(this.profile, this.secrets);
    const headers = new Headers(init.headers);
    headers.set("Content-Type", "application/json");
    headers.set("anthropic-version", "2023-06-01");
    if (key) headers.set("x-api-key", key);
    return fetchWithRetry(this.fetchImplementation, `${this.baseUrl()}${path}`, { ...init, headers });
  }

  private baseUrl(): string {
    return (this.profile.baseUrl ?? "https://api.anthropic.com/v1").replace(/\/$/, "");
  }
}

const GeminiResponseSchema = z.object({
  candidates: z.array(z.object({
    content: z.object({
      parts: z.array(z.object({
        text: z.string().optional(),
        thought: z.boolean().optional(),
        thoughtSignature: z.string().optional(),
        functionCall: z.object({
          name: z.string(),
          args: z.record(z.string(), z.unknown()).optional(),
        }).passthrough().optional(),
      }).passthrough()).optional(),
    }).passthrough().optional(),
  }).passthrough()).optional(),
  usageMetadata: z.object({
    promptTokenCount: z.number().int().nonnegative().optional(),
    candidatesTokenCount: z.number().int().nonnegative().optional(),
    totalTokenCount: z.number().int().nonnegative().optional(),
  }).passthrough().optional(),
}).passthrough();

const GeminiModelsSchema = z.object({
  models: z.array(z.object({ name: z.string() }).passthrough()).optional(),
}).passthrough();

export class GeminiClient implements ProviderClient {
  private readonly thoughtSignatures = new Map<string, string>();

  constructor(
    readonly profile: ModelProfile,
    private readonly secrets: SecretResolver,
    private readonly fetchImplementation: FetchLike = globalThis.fetch,
  ) {
    if (profile.transport !== "gemini") {
      throw new Error(`Unsupported transport for GeminiClient: ${profile.transport}`);
    }
  }

  async complete(input: ProviderTurnInput): Promise<ProviderTurnResult> {
    const modelPath = normalizeGeminiModelPath(this.profile.model);
    const payload: Record<string, unknown> = {
      systemInstruction: { parts: [{ text: input.systemPrompt }] },
      contents: toGeminiContents(input.messages, this.thoughtSignatures),
      generationConfig: {
        maxOutputTokens: input.maxTokens ?? 4096,
      },
    };

    if (input.tools.length > 0) {
      payload.tools = [{
        functionDeclarations: input.tools.map((tool) => ({
          name: tool.name,
          description: tool.description,
          parameters: stripAdditionalProperties(tool.parameters),
        })),
      }];
    }

    const response = await this.request(`/${modelPath}:generateContent`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    const parsed = GeminiResponseSchema.parse(await response.json());
    const parts = parsed.candidates?.[0]?.content?.parts ?? [];

    const content = parts
      .filter((part) => !part.thought && typeof part.text === "string")
      .map((part) => part.text!)
      .join("\n")
      .trim();

    const toolCalls: ToolCall[] = [];
    for (const part of parts) {
      if (!part.functionCall) continue;
      const id = `gemini_${randomUUID()}`;
      if (part.thoughtSignature) {
        this.thoughtSignatures.set(id, part.thoughtSignature);
      }
      toolCalls.push({
        id,
        name: part.functionCall.name,
        arguments: part.functionCall.args ?? {},
      });
    }

    if (!content && toolCalls.length === 0) {
      throw new Error("Gemini returned neither text nor tool calls.");
    }

    const usageMetadata = parsed.usageMetadata;
    const inputTokens = usageMetadata?.promptTokenCount ?? 0;
    const outputTokens = usageMetadata?.candidatesTokenCount ?? 0;
    const totalTokens = usageMetadata?.totalTokenCount ?? inputTokens + outputTokens;

    return {
      content,
      toolCalls,
      usage: usageMetadata ? { inputTokens, outputTokens, totalTokens } : undefined,
    };
  }

  async testConnection(): Promise<ConnectionTestResult> {
    const response = await this.request("/models?pageSize=200", { method: "GET" });
    const parsed = GeminiModelsSchema.parse(await response.json());
    const models = (parsed.models ?? []).map((model) => model.name.replace(/^models\//, ""));
    const target = this.profile.model.replace(/^models\//, "");
    return {
      modelAvailable: models.includes(target),
      modelCount: models.length,
      models,
    };
  }

  private async request(path: string, init: RequestInit): Promise<Response> {
    const key = await resolveRequiredKey(this.profile, this.secrets);
    const headers = new Headers(init.headers);
    headers.set("Content-Type", "application/json");
    if (key) headers.set("x-goog-api-key", key);
    return fetchWithRetry(this.fetchImplementation, `${this.baseUrl()}${path}`, { ...init, headers });
  }

  private baseUrl(): string {
    return (this.profile.baseUrl ?? "https://generativelanguage.googleapis.com/v1beta").replace(/\/$/, "");
  }
}

function normalizeGeminiModelPath(model: string): string {
  const cleaned = model.trim().replace(/^\/+/, "");
  return cleaned.startsWith("models/") ? cleaned : `models/${cleaned}`;
}

function stripAdditionalProperties(schema: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(schema)) {
    if (key === "additionalProperties") continue;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      result[key] = stripAdditionalProperties(value as Record<string, unknown>);
    } else {
      result[key] = value;
    }
  }
  return result;
}

function imageDataUrl(image: ImageAttachment): string {
  return `data:${image.mimeType};base64,${image.base64}`;
}

function toOpenAIChatMessages(message: ConversationMessage): Array<Record<string, unknown>> {
  if (message.role === "user") {
    if (!message.images || message.images.length === 0) {
      return [{ role: "user", content: message.content }];
    }
    return [{
      role: "user",
      content: [
        { type: "text", text: message.content },
        ...message.images.map((image) => ({
          type: "image_url",
          image_url: { url: imageDataUrl(image) },
        })),
      ],
    }];
  }
  if (message.role === "tool") {
    const items: Array<Record<string, unknown>> = [{
      role: "tool",
      tool_call_id: message.toolCallId,
      content: message.content,
    }];
    if (message.images && message.images.length > 0) {
      const labels = message.images.map((image) => image.label).filter(Boolean).join(", ");
      items.push({
        role: "user",
        content: [
          { type: "text", text: `Image attachment from ${message.name}${labels ? ` (${labels})` : ""}:` },
          ...message.images.map((image) => ({
            type: "image_url",
            image_url: { url: imageDataUrl(image) },
          })),
        ],
      });
    }
    return items;
  }
  const payload: Record<string, unknown> = {
    role: "assistant",
    content: message.content || null,
  };
  if (message.toolCalls && message.toolCalls.length > 0) {
    payload.tool_calls = message.toolCalls.map((call) => ({
      id: call.id,
      type: "function",
      function: {
        name: call.name,
        arguments: JSON.stringify(call.arguments),
      },
    }));
  }
  return [payload];
}

function toOpenAIResponsesItems(message: ConversationMessage): Array<Record<string, unknown>> {
  if (message.role === "user") {
    if (!message.images || message.images.length === 0) {
      return [{ role: "user", content: message.content }];
    }
    return [{
      role: "user",
      content: [
        { type: "input_text", text: message.content },
        ...message.images.map((image) => ({
          type: "input_image",
          image_url: imageDataUrl(image),
        })),
      ],
    }];
  }
  if (message.role === "tool") {
    const items: Array<Record<string, unknown>> = [{
      type: "function_call_output",
      call_id: message.toolCallId,
      output: message.content,
    }];
    if (message.images && message.images.length > 0) {
      items.push({
        role: "user",
        content: [
          { type: "input_text", text: `Image attachment from ${message.name}:` },
          ...message.images.map((image) => ({
            type: "input_image",
            image_url: imageDataUrl(image),
          })),
        ],
      });
    }
    return items;
  }
  const items: Array<Record<string, unknown>> = [];
  if (message.content) {
    items.push({ role: "assistant", content: message.content });
  }
  for (const call of message.toolCalls ?? []) {
    items.push({
      type: "function_call",
      call_id: call.id,
      name: call.name,
      arguments: JSON.stringify(call.arguments),
    });
  }
  return items;
}

function toAnthropicMessages(messages: ConversationMessage[]): Array<Record<string, unknown>> {
  const output: Array<Record<string, unknown>> = [];

  for (const message of messages) {
    if (message.role === "user") {
      if (!message.images || message.images.length === 0) {
        output.push({ role: "user", content: message.content });
      } else {
        output.push({
          role: "user",
          content: [
            { type: "text", text: message.content },
            ...message.images.map((image) => ({
              type: "image",
              source: { type: "base64", media_type: image.mimeType, data: image.base64 },
            })),
          ],
        });
      }
      continue;
    }
    if (message.role === "assistant") {
      const blocks: Array<Record<string, unknown>> = [];
      if (message.content) blocks.push({ type: "text", text: message.content });
      for (const call of message.toolCalls ?? []) {
        blocks.push({
          type: "tool_use",
          id: call.id,
          name: call.name,
          input: call.arguments,
        });
      }
      output.push({ role: "assistant", content: blocks });
      continue;
    }

    const toolContent: unknown = message.images && message.images.length > 0
      ? [
          { type: "text", text: message.content },
          ...message.images.map((image) => ({
            type: "image",
            source: { type: "base64", media_type: image.mimeType, data: image.base64 },
          })),
        ]
      : message.content;

    const toolBlock = {
      type: "tool_result",
      tool_use_id: message.toolCallId,
      content: toolContent,
      is_error: Boolean(message.isError),
    };
    const previous = output[output.length - 1];
    if (previous && previous.role === "user" && Array.isArray(previous.content)) {
      previous.content.push(toolBlock);
    } else {
      output.push({ role: "user", content: [toolBlock] });
    }
  }

  return output;
}

function toGeminiContents(
  messages: ConversationMessage[],
  thoughtSignatures: ReadonlyMap<string, string>,
): Array<Record<string, unknown>> {
  const output: Array<Record<string, unknown>> = [];

  for (const message of messages) {
    if (message.role === "user") {
      const parts: Array<Record<string, unknown>> = [{ text: message.content }];
      for (const image of message.images ?? []) {
        parts.push({ inlineData: { mimeType: image.mimeType, data: image.base64 } });
      }
      output.push({ role: "user", parts });
      continue;
    }
    if (message.role === "assistant") {
      const parts: Array<Record<string, unknown>> = [];
      if (message.content) parts.push({ text: message.content });
      for (const call of message.toolCalls ?? []) {
        const part: Record<string, unknown> = {
          functionCall: {
            name: call.name,
            args: call.arguments,
          },
        };
        const signature = thoughtSignatures.get(call.id);
        if (signature) part.thoughtSignature = signature;
        parts.push(part);
      }
      output.push({ role: "model", parts });
      continue;
    }

    const extraParts: Array<Record<string, unknown>> = [
      {
        functionResponse: {
          name: message.name,
          response: message.isError
            ? { error: message.content }
            : { output: message.content },
        },
      },
      ...(message.images ?? []).map((image) => ({
        inlineData: { mimeType: image.mimeType, data: image.base64 },
      })),
    ];

    const previous = output[output.length - 1];
    if (previous && previous.role === "user" && Array.isArray(previous.parts)) {
      previous.parts.push(...extraParts);
    } else {
      output.push({ role: "user", parts: extraParts });
    }
  }

  return output;
}

function parseJsonArguments(raw: string | undefined): Record<string, unknown> {
  if (!raw || !raw.trim()) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? parsed as Record<string, unknown>
      : { value: parsed };
  } catch {
    return { raw };
  }
}

function normalizeOpenAIUsage(usage: z.infer<typeof OpenAIUsageSchema> | undefined): AgentUsage | undefined {
  if (!usage) return undefined;
  const inputTokens = usage.input_tokens ?? usage.prompt_tokens ?? 0;
  const outputTokens = usage.output_tokens ?? usage.completion_tokens ?? 0;
  const totalTokens = usage.total_tokens ?? inputTokens + outputTokens;
  return { inputTokens, outputTokens, totalTokens };
}

async function resolveRequiredKey(profile: ModelProfile, secrets: SecretResolver): Promise<string | null> {
  const key = await secrets.resolve(profile.credential);
  if (profile.credential.type !== "none" && !key) {
    throw new Error(`No API key is available for model profile ${profile.id}.`);
  }
  return key;
}

async function fetchWithRetry(
  fetchImplementation: FetchLike,
  url: string,
  init: RequestInit,
): Promise<Response> {
  let response: Response | undefined;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      response = await fetchImplementation(url, {
        ...init,
        signal: AbortSignal.timeout(60_000),
      });
    } catch (error) {
      if (attempt === 0) {
        await wait(250);
        continue;
      }
      if (error instanceof Error && error.name === "TimeoutError") {
        throw new Error("The model request timed out after 60 seconds.");
      }
      throw new Error(`Could not reach the model endpoint: ${error instanceof Error ? error.message : String(error)}`);
    }
    if (attempt === 0 && (response.status === 429 || response.status >= 500)) {
      await wait(250);
      continue;
    }
    break;
  }

  if (!response) throw new Error("Could not reach the model endpoint.");
  if (!response.ok) {
    const body = await response.text();
    let detail = body.slice(0, 350);
    try {
      const parsed = JSON.parse(body) as { error?: { message?: string } | string; message?: string };
      detail = typeof parsed.error === "string"
        ? parsed.error
        : parsed.error?.message ?? parsed.message ?? detail;
    } catch {
      // Keep bounded body preview when response is non-JSON.
    }
    throw new Error(`Model API returned ${response.status}: ${detail || response.statusText}`);
  }
  return response;
}

function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

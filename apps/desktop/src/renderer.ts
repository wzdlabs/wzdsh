export {};

type SkillSummary = {
  name: string;
  description: string;
  references: string[];
};

type ModelProfile = {
  id: string;
  displayName: string;
  model: string;
  transport: string;
};

type ConnectorConfig = {
  id: string;
  name: string;
  command: string;
  args: string[];
  enabled: boolean;
  approval: "confirm" | "auto";
};

type ImageAttachment = {
  mimeType: string;
  base64: string;
  label?: string;
};

type AppState = {
  version: string;
  workspaceDir: string;
  assetsDir: string | null;
  skillsDir: string;
  skillsSource?: string;
  activeSkill: string | null;
  skills: SkillSummary[];
  activeProfileId: string | null;
  profiles: ModelProfile[];
  connectors: ConnectorConfig[];
  mcpToolCount: number;
  mcpWarnings: string[];
};

type WebviewElement = HTMLElement & {
  src: string;
  getURL(): string;
  getTitle(): string;
  goBack(): void;
  goForward(): void;
  reload(): void;
  loadURL(url: string): Promise<void>;
  executeJavaScript(code: string): Promise<unknown>;
  capturePage(): Promise<{ toPNG(): Uint8Array }>;
};

declare global {
  interface Window {
    wzd: {
      bootstrap(): Promise<AppState>;
      selectModel(profileId: string): Promise<AppState>;
      addModel(payload: {
        provider: string;
        id: string;
        displayName?: string;
        model: string;
        baseUrl?: string;
        apiKey?: string;
        noKey?: boolean;
      }): Promise<{
        testResult: { modelAvailable: boolean; modelCount: number };
        state: AppState;
      }>;
      testModel(profileId: string): Promise<{ modelAvailable: boolean; modelCount: number }>;
      removeModel(profileId: string): Promise<AppState>;
      selectSkill(skillName: string | null): Promise<AppState>;
      syncSkills(): Promise<{ state: AppState }>;
      linkSkillsFolder(): Promise<AppState>;
      pickFolder(target: "workspace" | "assets"): Promise<AppState>;
      openFolder(target: "workspace" | "assets"): Promise<{ ok: boolean }>;
      clearAssets(): Promise<AppState>;
      pickImages(): Promise<ImageAttachment[]>;
      addConnector(payload: {
        id: string;
        name: string;
        command: string;
        args: string[];
        approval: "confirm" | "auto";
      }): Promise<AppState>;
      toggleConnector(id: string, enabled: boolean): Promise<AppState>;
      removeConnector(id: string): Promise<AppState>;
      send(message: string, images?: ImageAttachment[]): Promise<{
        content: string;
        usage?: { totalTokens: number };
      }>;
      clearHistory(): Promise<{ ok: boolean }>;
      respondApproval(requestId: string, approved: boolean): void;
      respondBrowser(requestId: string, result?: unknown, error?: string): void;
      onEvent(listener: (event: Record<string, unknown>) => void): void;
      onApprovalRequest(listener: (request: {
        requestId: string;
        toolName: string;
        summary: string;
        details: string;
      }) => void): void;
      onBrowserRequest(listener: (request: {
        requestId: string;
        action: "read_page" | "screenshot";
      }) => void): void;
    };
  }
}

const ICONS = {
  search: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  mail: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  target: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
  layers: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  globe: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  image: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
  file: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  terminal: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
  plug: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>`,
  shield: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  sparkles: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
  check: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  x: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  trash: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/></svg>`,
  alert: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
};

const PROVIDER_DEFAULTS: Record<string, { id: string; model: string; baseUrl: string }> = {
  openrouter: { id: "openrouter", model: "anthropic/claude-sonnet-4.5", baseUrl: "" },
  gemini: { id: "gemini", model: "gemini-2.5-pro", baseUrl: "" },
  anthropic: { id: "anthropic", model: "claude-sonnet-4-5", baseUrl: "" },
  openai: { id: "openai", model: "gpt-5", baseUrl: "" },
  custom: { id: "local", model: "qwen2.5:14b", baseUrl: "http://127.0.0.1:11434/v1" },
};

function formatSkillLabel(name: string): string {
  return name
    .replace(/^wzd[-_]+/i, "")
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function shortFolderName(path: string | null): string {
  if (!path) return "None";
  const parts = path.split(/[/\\]+/).filter(Boolean);
  return parts[parts.length - 1] ?? path;
}

function skillIcon(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes("scan") || lower.includes("research")) return ICONS.search;
  if (lower.includes("email")) return ICONS.mail;
  if (lower.includes("ads") || lower.includes("meta")) return ICONS.target;
  return ICONS.layers;
}

function toolIcon(toolName: string): string {
  if (toolName.startsWith("mcp_")) return ICONS.plug;
  if (toolName.includes("image") || toolName.includes("screenshot")) return ICONS.image;
  if (toolName.includes("browser") || toolName.includes("fetch")) return ICONS.globe;
  if (toolName.includes("shell")) return ICONS.terminal;
  if (toolName.includes("skill")) return ICONS.layers;
  return ICONS.file;
}

const modelTrigger = document.getElementById("modelTrigger") as HTMLButtonElement;
const modelTriggerLabel = document.getElementById("modelTriggerLabel")!;
const modelPopover = document.getElementById("modelPopover")!;
const composerSkillChip = document.getElementById("composerSkillChip")!;
const composerSkillName = document.getElementById("composerSkillName")!;
const clearSkillChipBtn = document.getElementById("clearSkillChipBtn") as HTMLButtonElement;
const usageLabel = document.getElementById("usageLabel")!;
const skillList = document.getElementById("skillList")!;
const workspaceShortEl = document.getElementById("workspaceShort")!;
const assetsShortEl = document.getElementById("assetsShort")!;
const connectorList = document.getElementById("connectorList")!;
const connectorForm = document.getElementById("connectorForm") as HTMLFormElement;
const railConnectorsBtn = document.getElementById("railConnectorsBtn") as HTMLButtonElement;
const chatPane = document.getElementById("chatPane")!;
const paneTitle = document.getElementById("paneTitle")!;
const paneSub = document.getElementById("paneSub")!;
const messagesEl = document.getElementById("messages")!;
const contextPanel = document.getElementById("contextPanel")!;
const attachmentStrip = document.getElementById("attachmentStrip")!;
const promptInput = document.getElementById("promptInput") as HTMLTextAreaElement;
const sendBtn = document.getElementById("sendBtn") as HTMLButtonElement;
const workspaceGrid = document.getElementById("workspaceGrid")!;
const toggleSidebarBtn = document.getElementById("toggleSidebarBtn") as HTMLButtonElement;
const toggleBrowserBtn = document.getElementById("toggleBrowserBtn") as HTMLButtonElement;
const browserResizer = document.getElementById("browserResizer")!;
const browserView = document.getElementById("browserView") as WebviewElement;
const browserUrlInput = document.getElementById("browserUrl") as HTMLInputElement;

const ctxSkill = document.getElementById("ctxSkill")!;
const ctxWorkspace = document.getElementById("ctxWorkspace")!;
const ctxAssets = document.getElementById("ctxAssets")!;
const ctxSkillsDir = document.getElementById("ctxSkillsDir")!;
const ctxMcpCount = document.getElementById("ctxMcpCount")!;

const modelsModal = document.getElementById("modelsModal")!;
const savedModelsList = document.getElementById("savedModelsList")!;
const addModelForm = document.getElementById("addModelForm") as HTMLFormElement;
const mProvider = document.getElementById("mProvider") as HTMLSelectElement;
const mId = document.getElementById("mId") as HTMLInputElement;
const mModel = document.getElementById("mModel") as HTMLInputElement;
const mBaseUrl = document.getElementById("mBaseUrl") as HTMLInputElement;
const mApiKey = document.getElementById("mApiKey") as HTMLInputElement;
const mNoKey = document.getElementById("mNoKey") as HTMLInputElement;
const saveModelBtn = document.getElementById("saveModelBtn") as HTMLButtonElement;
const modelFormStatus = document.getElementById("modelFormStatus")!;

let currentState: AppState | null = null;
let pendingImages: ImageAttachment[] = [];
let totalTokens = 0;
let sending = false;
let hasConversation = false;

function updatePaneHeader(): void {
  const active = currentState?.skills.find((item) => item.name === currentState?.activeSkill);
  if (active) {
    paneTitle.textContent = formatSkillLabel(active.name);
    paneSub.textContent = active.description;
  } else {
    paneTitle.textContent = "Workspace";
    paneSub.textContent = "Select a skill on the left or start a conversation below.";
  }
}

function renderWelcome(): void {
  if (hasConversation) return;
  messagesEl.innerHTML = `
    <div class="welcome">
      <p>Choose a skill in the sidebar, pick a client folder, drop visual assets directly into this window, or open the Browser pane.</p>
      <div class="starter-grid">
        <button class="starter-card" type="button" data-starter="folder">
          <strong>Client Folder</strong>
          <span>Choose where drafts and reports save</span>
        </button>
        <button class="starter-card" type="button" data-starter="assets">
          <strong>Brand Assets</strong>
          <span>Mount Google Drive or creatives read-only</span>
        </button>
        <button class="starter-card" type="button" data-starter="browser">
          <strong>Live Browser</strong>
          <span>Review Klaviyo, Meta Ads, or Notion side by side</span>
        </button>
      </div>
    </div>
  `;

  messagesEl.querySelectorAll("[data-starter]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const action = (btn as HTMLElement).dataset.starter;
      if (action === "folder") renderState(await window.wzd.pickFolder("workspace"));
      else if (action === "assets") renderState(await window.wzd.pickFolder("assets"));
      else if (action === "browser") {
        workspaceGrid.classList.add("browser-open");
        toggleBrowserBtn.classList.add("active");
      }
    });
  });
}

function clearWelcomeIfNeeded(): void {
  if (!hasConversation) {
    hasConversation = true;
    messagesEl.innerHTML = "";
  }
}

function renderSavedModels(state: AppState): void {
  savedModelsList.innerHTML = "";
  if (state.profiles.length === 0) {
    savedModelsList.innerHTML = `<div style="font-size:12px;color:var(--faint);">No AI models connected yet. Add one below to get started.</div>`;
    return;
  }
  for (const profile of state.profiles) {
    const row = document.createElement("div");
    row.className = `saved-model-row${profile.id === state.activeProfileId ? " active" : ""}`;
    row.innerHTML =
      `<div><div style="font-weight:500;font-size:13px;">${escapeHtml(profile.displayName)} <span style="color:var(--faint);font-weight:400;">(${escapeHtml(profile.id)})</span></div>` +
      `<div style="font-size:11.5px;color:var(--faint);margin-top:2px;">${escapeHtml(profile.model)} · ${escapeHtml(profile.transport)}</div></div>`;

    const actions = document.createElement("div");
    actions.className = "section-actions";

    const testBtn = document.createElement("button");
    testBtn.type = "button";
    testBtn.className = "mini-btn";
    testBtn.textContent = "Test";
    testBtn.addEventListener("click", async () => {
      testBtn.textContent = "Testing...";
      try {
        const res = await window.wzd.testModel(profile.id);
        setFormStatus(`Connected to ${profile.displayName}: ${res.modelCount} models visible.`, "ok");
      } catch (error) {
        setFormStatus(error instanceof Error ? error.message : String(error), "error");
      } finally {
        testBtn.textContent = "Test";
      }
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "mini-btn";
    removeBtn.title = "Remove profile";
    removeBtn.innerHTML = ICONS.trash;
    removeBtn.addEventListener("click", async () => {
      renderState(await window.wzd.removeModel(profile.id));
    });

    actions.append(testBtn, removeBtn);
    row.append(actions);
    savedModelsList.append(row);
  }
}

function setFormStatus(message: string, kind: "ok" | "error" | "" = ""): void {
  modelFormStatus.textContent = message;
  modelFormStatus.className = `form-status${kind ? ` ${kind}` : ""}`;
}

function shortModelLabel(model: string): string {
  const parts = model.split("/");
  return parts[parts.length - 1] ?? model;
}

function renderModelPopover(state: AppState): void {
  const active = state.profiles.find((p) => p.id === state.activeProfileId) ?? state.profiles[0] ?? null;
  modelTriggerLabel.textContent = active ? shortModelLabel(active.model) : "Connect model";

  modelPopover.innerHTML = "";
  const label = document.createElement("div");
  label.className = "popover-label";
  label.textContent = "Models";
  modelPopover.append(label);

  if (state.profiles.length === 0) {
    const empty = document.createElement("div");
    empty.style.cssText = "font-size:12px;color:var(--faint);padding:6px 8px;";
    empty.textContent = "No models added yet";
    modelPopover.append(empty);
  } else {
    for (const profile of state.profiles) {
      const isSelected = profile.id === state.activeProfileId;
      const item = document.createElement("button");
      item.type = "button";
      item.className = `popover-item${isSelected ? " active" : ""}`;
      item.setAttribute("role", "menuitemradio");
      item.setAttribute("aria-checked", String(isSelected));
      item.innerHTML =
        `<span class="popover-item-main"><span class="popover-item-title">${escapeHtml(shortModelLabel(profile.model))}</span>` +
        `<span class="popover-item-sub">${escapeHtml(profile.displayName)} · ${escapeHtml(profile.model)}</span></span>` +
        `${isSelected ? ICONS.check : ""}`;
      item.addEventListener("click", async () => {
        closeModelPopover();
        renderState(await window.wzd.selectModel(profile.id));
      });
      modelPopover.append(item);
    }
  }

  const divider = document.createElement("div");
  divider.className = "popover-divider";
  modelPopover.append(divider);

  const manage = document.createElement("button");
  manage.type = "button";
  manage.className = "popover-item";
  manage.innerHTML =
    `<span class="popover-item-main"><span class="popover-item-title">Add or manage models…</span>` +
    `<span class="popover-item-sub">OpenRouter, Gemini, Anthropic, OpenAI, Local</span></span>`;
  manage.addEventListener("click", () => {
    closeModelPopover();
    setFormStatus("");
    modelsModal.classList.add("open");
  });
  modelPopover.append(manage);
}

function closeModelPopover(): void {
  modelPopover.classList.remove("open");
  modelTrigger.classList.remove("open");
  modelTrigger.setAttribute("aria-expanded", "false");
}

function syncComposerState(): void {
  promptInput.style.height = "auto";
  promptInput.style.height = `${Math.min(promptInput.scrollHeight, 180)}px`;
  const hasPayload = promptInput.value.trim().length > 0 || pendingImages.length > 0;
  sendBtn.disabled = sending || !hasPayload;
}

function renderState(state: AppState): void {
  currentState = state;
  updatePaneHeader();
  renderModelPopover(state);
  renderSavedModels(state);

  if (state.activeSkill) {
    composerSkillName.textContent = formatSkillLabel(state.activeSkill);
    composerSkillChip.classList.add("visible");
  } else {
    composerSkillChip.classList.remove("visible");
  }

  workspaceShortEl.textContent = shortFolderName(state.workspaceDir);
  assetsShortEl.textContent = shortFolderName(state.assetsDir);
  ctxSkill.textContent = state.activeSkill ? formatSkillLabel(state.activeSkill) : "None";
  ctxWorkspace.textContent = state.workspaceDir;
  ctxAssets.textContent = state.assetsDir ?? "None mounted";
  ctxSkillsDir.textContent = state.skillsDir;
  ctxMcpCount.textContent = String(state.mcpToolCount);

  skillList.innerHTML = "";
  if (state.skills.length === 0) {
    const empty = document.createElement("div");
    empty.className = "expanded-only";
    empty.style.cssText = "font-size:12px;color:var(--faint);padding:4px 9px;";
    empty.textContent = "No skills loaded";
    skillList.append(empty);
  } else {
    for (const skill of state.skills) {
      const label = formatSkillLabel(skill.name);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `nav-row${state.activeSkill === skill.name ? " active" : ""}`;
      btn.title = `${label} — ${skill.description}`;
      btn.innerHTML =
        `<span class="row-icon">${skillIcon(skill.name)}</span>` +
        `<span class="row-label">${escapeHtml(label)}</span>`;
      btn.addEventListener("click", async () => {
        const next = state.activeSkill === skill.name ? null : skill.name;
        renderState(await window.wzd.selectSkill(next));
      });
      skillList.append(btn);
    }
  }

  connectorList.innerHTML = "";
  if (state.connectors.length === 0) {
    const empty = document.createElement("div");
    empty.className = "expanded-only";
    empty.style.cssText = "font-size:12px;color:var(--faint);padding:4px 9px;";
    empty.textContent = "None connected";
    connectorList.append(empty);
  } else {
    for (const conn of state.connectors) {
      const row = document.createElement("div");
      row.className = "connector-item";
      row.innerHTML = `<span class="status-dot${conn.enabled ? " on" : ""}"></span><span class="connector-name">${escapeHtml(conn.name)}</span>`;

      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "ghost-icon";
      toggleBtn.title = conn.enabled ? "Disable" : "Enable";
      toggleBtn.innerHTML = conn.enabled ? ICONS.check : ICONS.x;
      toggleBtn.addEventListener("click", async () => {
        renderState(await window.wzd.toggleConnector(conn.id, !conn.enabled));
      });

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "ghost-icon";
      removeBtn.title = "Remove";
      removeBtn.innerHTML = ICONS.trash;
      removeBtn.addEventListener("click", async () => {
        renderState(await window.wzd.removeConnector(conn.id));
      });

      row.append(toggleBtn, removeBtn);
      connectorList.append(row);
    }
  }

  if (!hasConversation) renderWelcome();
}

function renderAttachments(): void {
  attachmentStrip.innerHTML = "";
  pendingImages.forEach((img, index) => {
    const chip = document.createElement("span");
    chip.className = "attachment-chip";
    chip.innerHTML = `${ICONS.image}<span>${escapeHtml(img.label ?? `image-${index + 1}`)}</span>`;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "ghost-icon";
    remove.innerHTML = ICONS.x;
    remove.addEventListener("click", () => {
      pendingImages.splice(index, 1);
      renderAttachments();
    });
    chip.append(remove);
    attachmentStrip.append(chip);
  });
  syncComposerState();
}

function appendUserMessage(text: string, images: ImageAttachment[]): void {
  clearWelcomeIfNeeded();
  const el = document.createElement("div");
  el.className = "msg user";
  el.textContent = text;
  if (images.length > 0) {
    const note = document.createElement("div");
    note.style.cssText = "font-size:11px;color:var(--soft);margin-top:6px;display:inline-flex;align-items:center;gap:5px;";
    note.innerHTML = `${ICONS.image}<span>${escapeHtml(images.map((item) => item.label ?? "image").join(", "))}</span>`;
    el.append(note);
  }
  messagesEl.append(el);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function appendAssistantMessage(markdown: string): void {
  clearWelcomeIfNeeded();
  const el = document.createElement("div");
  el.className = "msg assistant";
  el.innerHTML = `<div class="label">${ICONS.sparkles}<span>WZD</span></div><div>${renderSimpleMarkdown(markdown)}</div>`;
  messagesEl.append(el);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function appendToolPill(iconHtml: string, text: string, isError = false): void {
  clearWelcomeIfNeeded();
  const el = document.createElement("div");
  el.className = `tool-pill${isError ? " error" : ""}`;
  el.innerHTML = `${iconHtml}<span>${escapeHtml(text)}</span>`;
  messagesEl.append(el);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function renderSimpleMarkdown(text: string): string {
  const escaped = escapeHtml(text);
  return escaped
    .replace(/```[^\n]*\n([\s\S]*?)```/g, "<pre><code>$1</code></pre>")
    .replace(/`([^`\n]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
    .replace(/^###\s+(.+)$/gm, "<h4>$1</h4>")
    .replace(/^##\s+(.+)$/gm, "<h3>$1</h3>")
    .replace(/^#\s+(.+)$/gm, "<h2>$1</h2>")
    .replace(/\n/g, "<br>");
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function handleSend(): Promise<void> {
  if (sending) return;
  const text = promptInput.value.trim();
  if (!text && pendingImages.length === 0) return;

  switchViewTab("chat");
  const images = [...pendingImages];
  pendingImages = [];
  renderAttachments();
  promptInput.value = "";
  appendUserMessage(text || "(inspect attached images)", images);

  sending = true;
  syncComposerState();
  try {
    await window.wzd.send(text || "Inspect the attached image(s).", images);
  } catch (error) {
    appendToolPill(ICONS.alert, `Error: ${error instanceof Error ? error.message : String(error)}`, true);
  } finally {
    sending = false;
    syncComposerState();
  }
}

function switchViewTab(tab: "chat" | "context"): void {
  document.querySelectorAll("[data-view-tab]").forEach((btn) => {
    btn.classList.toggle("active", (btn as HTMLElement).dataset.viewTab === tab);
  });
  messagesEl.classList.toggle("hidden", tab !== "chat");
  contextPanel.classList.toggle("visible", tab === "context");
}

document.querySelectorAll("[data-view-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tab = (btn as HTMLElement).dataset.viewTab === "context" ? "context" : "chat";
    switchViewTab(tab);
  });
});

window.wzd.onEvent((event) => {
  if (event.type === "tool_call") {
    const toolName = String(event.toolName);
    appendToolPill(toolIcon(toolName), `${toolName} ${String(event.summary)}`);
  } else if (event.type === "tool_result" && event.isError) {
    appendToolPill(ICONS.alert, `${String(event.toolName)} ${String(event.summary)}`, true);
  } else if (event.type === "approval_denied") {
    appendToolPill(ICONS.x, `denied: ${String(event.summary)}`, true);
  } else if (event.type === "assistant_message") {
    const usage = event.usage as { totalTokens?: number } | undefined;
    if (usage?.totalTokens) {
      totalTokens += usage.totalTokens;
      usageLabel.textContent = `${totalTokens.toLocaleString()} tokens`;
    }
    appendAssistantMessage(String(event.content ?? ""));
  }
});

window.wzd.onApprovalRequest((request) => {
  clearWelcomeIfNeeded();
  const card = document.createElement("div");
  card.className = "approval-card";
  card.innerHTML = `<div class="approval-head">${ICONS.shield}<span>Approval required · ${escapeHtml(request.toolName)}</span></div><pre>${escapeHtml(request.details)}</pre>`;
  const actions = document.createElement("div");
  actions.className = "approval-actions";

  const approveBtn = document.createElement("button");
  approveBtn.type = "button";
  approveBtn.className = "btn-primary";
  approveBtn.innerHTML = `${ICONS.check}<span>Approve</span>`;

  const denyBtn = document.createElement("button");
  denyBtn.type = "button";
  denyBtn.className = "btn-danger";
  denyBtn.innerHTML = `${ICONS.x}<span>Deny</span>`;

  const finish = (approved: boolean) => {
    approveBtn.disabled = true;
    denyBtn.disabled = true;
    actions.innerHTML = `<span style="display:inline-flex;align-items:center;gap:5px;font-size:11.5px;color:${approved ? "var(--ok)" : "#fca5a5"};">${approved ? ICONS.check : ICONS.x}${approved ? "Approved" : "Denied"}</span>`;
    window.wzd.respondApproval(request.requestId, approved);
  };

  approveBtn.addEventListener("click", () => finish(true));
  denyBtn.addEventListener("click", () => finish(false));
  actions.append(approveBtn, denyBtn);
  card.append(actions);
  messagesEl.append(card);
  messagesEl.scrollTop = messagesEl.scrollHeight;
});

window.wzd.onBrowserRequest(async ({ requestId, action }) => {
  if (!workspaceGrid.classList.contains("browser-open")) {
    window.wzd.respondBrowser(requestId, undefined, "Browser pane is closed. Open the Browser panel first.");
    return;
  }
  try {
    if (action === "read_page") {
      const text = await browserView.executeJavaScript("document.body ? document.body.innerText : ''");
      window.wzd.respondBrowser(requestId, {
        url: browserView.getURL(),
        title: browserView.getTitle(),
        text: typeof text === "string" ? text : "",
      });
      return;
    }
    const image = await browserView.capturePage();
    const bytes = image.toPNG();
    let binary = "";
    for (let index = 0; index < bytes.length; index += 1) {
      binary += String.fromCharCode(bytes[index]!);
    }
    window.wzd.respondBrowser(requestId, {
      url: browserView.getURL(),
      base64: btoa(binary),
    });
  } catch (error) {
    window.wzd.respondBrowser(requestId, undefined, error instanceof Error ? error.message : String(error));
  }
});

// Drag & drop images onto chat pane
chatPane.addEventListener("dragover", (event) => {
  event.preventDefault();
  chatPane.classList.add("drag-over");
});
chatPane.addEventListener("dragleave", () => chatPane.classList.remove("drag-over"));
chatPane.addEventListener("drop", async (event) => {
  event.preventDefault();
  chatPane.classList.remove("drag-over");
  const files = Array.from(event.dataTransfer?.files ?? []);
  for (const file of files) {
    if (!["image/png", "image/jpeg", "image/webp", "image/gif"].includes(file.type)) continue;
    if (file.size > 6 * 1024 * 1024) continue;
    const base64 = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result ?? "").split(",")[1] ?? "");
      reader.readAsDataURL(file);
    });
    if (base64) pendingImages.push({ mimeType: file.type, base64, label: file.name });
  }
  renderAttachments();
});

// Model popover + modal
modelTrigger.addEventListener("click", (event) => {
  event.stopPropagation();
  const next = !modelPopover.classList.contains("open");
  modelPopover.classList.toggle("open", next);
  modelTrigger.classList.toggle("open", next);
  modelTrigger.setAttribute("aria-expanded", String(next));
});
document.addEventListener("click", (event) => {
  if (!modelPopover.contains(event.target as Node) && !modelTrigger.contains(event.target as Node)) {
    closeModelPopover();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModelPopover();
    modelsModal.classList.remove("open");
  }
});
clearSkillChipBtn.addEventListener("click", async () => {
  renderState(await window.wzd.selectSkill(null));
});
document.getElementById("closeModelsModal")!.addEventListener("click", () => modelsModal.classList.remove("open"));
modelsModal.addEventListener("click", (event) => {
  if (event.target === modelsModal) modelsModal.classList.remove("open");
});
mProvider.addEventListener("change", () => {
  const preset = PROVIDER_DEFAULTS[mProvider.value] ?? PROVIDER_DEFAULTS.openrouter!;
  mId.value = preset.id;
  mModel.value = preset.model;
  mBaseUrl.value = preset.baseUrl;
  mNoKey.checked = mProvider.value === "custom";
});
addModelForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setFormStatus("Testing connection and saving to macOS Keychain...");
  saveModelBtn.disabled = true;
  try {
    const res = await window.wzd.addModel({
      provider: mProvider.value,
      id: mId.value,
      model: mModel.value,
      baseUrl: mBaseUrl.value,
      apiKey: mApiKey.value,
      noKey: mNoKey.checked,
    });
    renderState(res.state);
    mApiKey.value = "";
    setFormStatus(`Connected (${res.testResult.modelCount} models visible) and selected.`, "ok");
  } catch (error) {
    setFormStatus(error instanceof Error ? error.message : String(error), "error");
  } finally {
    saveModelBtn.disabled = false;
  }
});
document.getElementById("linkSkillsBtn")!.addEventListener("click", async () => {
  renderState(await window.wzd.linkSkillsFolder());
});
document.getElementById("syncSkillsBtn")!.addEventListener("click", async () => {
  try {
    const { state } = await window.wzd.syncSkills();
    renderState(state);
    appendToolPill(ICONS.check, "Synced skills");
  } catch (error) {
    appendToolPill(ICONS.alert, `Sync failed: ${error instanceof Error ? error.message : String(error)}`, true);
  }
});
document.getElementById("openWorkspaceBtn")!.addEventListener("click", () => void window.wzd.openFolder("workspace"));
document.getElementById("ctxOpenWorkspace")!.addEventListener("click", () => void window.wzd.openFolder("workspace"));
document.getElementById("ctxClearAssets")!.addEventListener("click", async () => renderState(await window.wzd.clearAssets()));
document.getElementById("pickWorkspaceBtn")!.addEventListener("click", async () => renderState(await window.wzd.pickFolder("workspace")));
document.getElementById("pickAssetsBtn")!.addEventListener("click", async () => renderState(await window.wzd.pickFolder("assets")));
document.getElementById("attachImageBtn")!.addEventListener("click", async () => {
  const picked = await window.wzd.pickImages();
  pendingImages.push(...picked);
  renderAttachments();
});
document.getElementById("clearChatBtn")!.addEventListener("click", async () => {
  await window.wzd.clearHistory();
  hasConversation = false;
  switchViewTab("chat");
  renderWelcome();
});
document.getElementById("toggleConnectorFormBtn")!.addEventListener("click", () => {
  connectorForm.classList.toggle("open");
});
connectorForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const id = (document.getElementById("connId") as HTMLInputElement).value;
  const name = (document.getElementById("connName") as HTMLInputElement).value;
  const command = (document.getElementById("connCmd") as HTMLInputElement).value;
  const argsRaw = (document.getElementById("connArgs") as HTMLInputElement).value.trim();
  const approval = (document.getElementById("connApproval") as HTMLSelectElement).value as "confirm" | "auto";
  const args = argsRaw ? argsRaw.split(/\s+/) : [];
  renderState(await window.wzd.addConnector({ id, name, command, args, approval }));
  connectorForm.reset();
  connectorForm.classList.remove("open");
});

// Collapsible left sidebar (expanded <-> icon-only rail)
function setSidebarCollapsed(collapsed: boolean): void {
  workspaceGrid.classList.toggle("sidebar-collapsed", collapsed);
  railConnectorsBtn.style.display = collapsed ? "flex" : "none";
  window.localStorage.setItem("wzd_sidebar_collapsed", collapsed ? "1" : "0");
  const current = parseInt(getComputedStyle(workspaceGrid).getPropertyValue("--browser-width"), 10);
  if (Number.isFinite(current)) {
    workspaceGrid.style.setProperty("--browser-width", `${clampBrowserWidth(current)}px`);
  }
}

if (window.localStorage.getItem("wzd_sidebar_collapsed") === "1") {
  setSidebarCollapsed(true);
}

toggleSidebarBtn.addEventListener("click", () => {
  setSidebarCollapsed(!workspaceGrid.classList.contains("sidebar-collapsed"));
});
railConnectorsBtn.addEventListener("click", () => {
  setSidebarCollapsed(false);
  connectorForm.classList.add("open");
});

// Draggable browser pane resizer
const DEFAULT_BROWSER_WIDTH = 500;
const savedBrowserWidth = Number(window.localStorage.getItem("wzd_browser_width"));
if (Number.isFinite(savedBrowserWidth) && savedBrowserWidth >= 320) {
  workspaceGrid.style.setProperty("--browser-width", `${savedBrowserWidth}px`);
}

function clampBrowserWidth(desired: number): number {
  const sidebarWidth = workspaceGrid.classList.contains("sidebar-collapsed") ? 54 : 224;
  const maxAllowed = Math.max(360, window.innerWidth - sidebarWidth - 320 - 5);
  return Math.round(Math.min(Math.max(desired, 320), maxAllowed));
}

browserResizer.addEventListener("mousedown", (event) => {
  event.preventDefault();
  document.body.classList.add("resizing");

  const onMouseMove = (moveEvent: MouseEvent) => {
    const nextWidth = clampBrowserWidth(window.innerWidth - moveEvent.clientX);
    workspaceGrid.style.setProperty("--browser-width", `${nextWidth}px`);
  };

  const onMouseUp = () => {
    document.body.classList.remove("resizing");
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", onMouseUp);
    const current = parseInt(getComputedStyle(workspaceGrid).getPropertyValue("--browser-width"), 10);
    if (Number.isFinite(current)) {
      window.localStorage.setItem("wzd_browser_width", String(current));
    }
  };

  window.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mouseup", onMouseUp);
});

browserResizer.addEventListener("dblclick", () => {
  const reset = clampBrowserWidth(DEFAULT_BROWSER_WIDTH);
  workspaceGrid.style.setProperty("--browser-width", `${reset}px`);
  window.localStorage.setItem("wzd_browser_width", String(reset));
});

window.addEventListener("resize", () => {
  const current = parseInt(getComputedStyle(workspaceGrid).getPropertyValue("--browser-width"), 10);
  if (Number.isFinite(current)) {
    workspaceGrid.style.setProperty("--browser-width", `${clampBrowserWidth(current)}px`);
  }
});

toggleBrowserBtn.addEventListener("click", () => {
  const open = workspaceGrid.classList.toggle("browser-open");
  toggleBrowserBtn.classList.toggle("active", open);
});

function navigateBrowser(raw: string): void {
  const trimmed = raw.trim();
  if (!trimmed) return;
  const url = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  browserUrlInput.value = url;
  void browserView.loadURL(url);
}
document.getElementById("browserGo")!.addEventListener("click", () => navigateBrowser(browserUrlInput.value));
browserUrlInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") navigateBrowser(browserUrlInput.value);
});
document.getElementById("browserBack")!.addEventListener("click", () => browserView.goBack());
document.getElementById("browserForward")!.addEventListener("click", () => browserView.goForward());
document.getElementById("browserReload")!.addEventListener("click", () => browserView.reload());
document.querySelectorAll("[data-url]").forEach((btn) => {
  btn.addEventListener("click", () => navigateBrowser((btn as HTMLElement).dataset.url ?? ""));
});
browserView.addEventListener("did-navigate", () => {
  browserUrlInput.value = browserView.getURL();
});

sendBtn.addEventListener("click", () => void handleSend());
promptInput.addEventListener("input", syncComposerState);
promptInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    void handleSend();
  }
});

void window.wzd.bootstrap().then((state) => {
  renderState(state);
  syncComposerState();
});

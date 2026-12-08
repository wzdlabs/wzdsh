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
      selectSkill(skillName: string | null): Promise<AppState>;
      syncSkills(): Promise<{ state: AppState }>;
      pickFolder(target: "workspace" | "assets"): Promise<AppState>;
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

const modelSelect = document.getElementById("modelSelect") as HTMLSelectElement;
const usageLabel = document.getElementById("usageLabel")!;
const skillList = document.getElementById("skillList")!;
const workspacePathEl = document.getElementById("workspacePath")!;
const assetsPathEl = document.getElementById("assetsPath")!;
const connectorList = document.getElementById("connectorList")!;
const connectorForm = document.getElementById("connectorForm") as HTMLFormElement;
const messagesEl = document.getElementById("messages")!;
const attachmentStrip = document.getElementById("attachmentStrip")!;
const promptInput = document.getElementById("promptInput") as HTMLTextAreaElement;
const sendBtn = document.getElementById("sendBtn") as HTMLButtonElement;
const workspaceGrid = document.getElementById("workspaceGrid")!;
const toggleBrowserBtn = document.getElementById("toggleBrowserBtn") as HTMLButtonElement;
const browserView = document.getElementById("browserView") as WebviewElement;
const browserUrlInput = document.getElementById("browserUrl") as HTMLInputElement;

let pendingImages: ImageAttachment[] = [];
let totalTokens = 0;
let sending = false;

function renderState(state: AppState): void {
  modelSelect.innerHTML = "";
  if (state.profiles.length === 0) {
    const opt = document.createElement("option");
    opt.textContent = "No model — run wzdsh models add";
    modelSelect.append(opt);
  } else {
    for (const profile of state.profiles) {
      const opt = document.createElement("option");
      opt.value = profile.id;
      opt.textContent = `${profile.id} · ${profile.model}`;
      opt.selected = profile.id === state.activeProfileId;
      modelSelect.append(opt);
    }
  }

  workspacePathEl.textContent = state.workspaceDir;
  assetsPathEl.textContent = state.assetsDir ?? "None mounted (Google Drive / client assets)";

  skillList.innerHTML = "";
  if (state.skills.length === 0) {
    const empty = document.createElement("div");
    empty.className = "skill-desc";
    empty.textContent = "No skills synced yet. Click Sync to pull wzdlabs/wzd-skills.";
    skillList.append(empty);
  } else {
    for (const skill of state.skills) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `skill-item${state.activeSkill === skill.name ? " active" : ""}`;
      btn.innerHTML = `<div class="skill-name">${escapeHtml(skill.name)}</div><div class="skill-desc">${escapeHtml(skill.description.slice(0, 92))}</div>`;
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
    empty.className = "skill-desc";
    empty.textContent = "No MCP connectors yet (Notion, Drive, Slack, Klaviyo).";
    connectorList.append(empty);
  } else {
    for (const conn of state.connectors) {
      const row = document.createElement("div");
      row.className = "connector-item";
      row.innerHTML = `<div><div class="skill-name">${escapeHtml(conn.name)}</div><div class="skill-desc">${escapeHtml(conn.id)} · ${conn.approval}</div></div>`;
      const actions = document.createElement("div");
      actions.style.display = "flex";
      actions.style.gap = "4px";

      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "mini-btn";
      toggleBtn.textContent = conn.enabled ? "On" : "Off";
      toggleBtn.addEventListener("click", async () => {
        renderState(await window.wzd.toggleConnector(conn.id, !conn.enabled));
      });

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "mini-btn";
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", async () => {
        renderState(await window.wzd.removeConnector(conn.id));
      });

      actions.append(toggleBtn, removeBtn);
      row.append(actions);
      connectorList.append(row);
    }
  }
}

function renderAttachments(): void {
  attachmentStrip.innerHTML = "";
  pendingImages.forEach((img, index) => {
    const chip = document.createElement("span");
    chip.className = "attachment-chip";
    chip.textContent = img.label ?? `image-${index + 1}`;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "mini-btn";
    remove.textContent = "×";
    remove.addEventListener("click", () => {
      pendingImages.splice(index, 1);
      renderAttachments();
    });
    chip.append(remove);
    attachmentStrip.append(chip);
  });
}

function appendUserMessage(text: string, images: ImageAttachment[]): void {
  const el = document.createElement("div");
  el.className = "msg user";
  el.textContent = text;
  if (images.length > 0) {
    const note = document.createElement("div");
    note.style.fontSize = "11px";
    note.style.color = "#6f8fe8";
    note.style.marginTop = "6px";
    note.textContent = `Attached: ${images.map((item) => item.label ?? "image").join(", ")}`;
    el.append(note);
  }
  messagesEl.append(el);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function appendAssistantMessage(markdown: string): void {
  const el = document.createElement("div");
  el.className = "msg assistant";
  el.innerHTML = `<div class="label">wzd ›</div><div>${renderSimpleMarkdown(markdown)}</div>`;
  messagesEl.append(el);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function appendToolPill(text: string, isError = false): void {
  const el = document.createElement("div");
  el.className = `tool-pill${isError ? " error" : ""}`;
  el.textContent = text;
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

  const images = [...pendingImages];
  pendingImages = [];
  renderAttachments();
  promptInput.value = "";
  appendUserMessage(text || "(inspect attached images)", images);

  sending = true;
  sendBtn.disabled = true;
  try {
    await window.wzd.send(text || "Inspect the attached image(s).", images);
  } catch (error) {
    appendToolPill(`Error: ${error instanceof Error ? error.message : String(error)}`, true);
  } finally {
    sending = false;
    sendBtn.disabled = false;
  }
}

window.wzd.onEvent((event) => {
  if (event.type === "tool_call") {
    appendToolPill(`▸ ${String(event.toolName)} ${String(event.summary)}`);
  } else if (event.type === "tool_result" && event.isError) {
    appendToolPill(`✗ ${String(event.toolName)} ${String(event.summary)}`, true);
  } else if (event.type === "approval_denied") {
    appendToolPill(`denied: ${String(event.summary)}`, true);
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
  const card = document.createElement("div");
  card.className = "approval-card";
  card.innerHTML = `<div style="font-size:12px;font-weight:600;color:var(--accent);">APPROVAL REQUIRED · ${escapeHtml(request.toolName)}</div><pre>${escapeHtml(request.details)}</pre>`;
  const actions = document.createElement("div");
  actions.className = "approval-actions";

  const approveBtn = document.createElement("button");
  approveBtn.type = "button";
  approveBtn.className = "btn-primary";
  approveBtn.textContent = "Approve";

  const denyBtn = document.createElement("button");
  denyBtn.type = "button";
  denyBtn.className = "btn-danger";
  denyBtn.textContent = "Deny";

  const finish = (approved: boolean) => {
    approveBtn.disabled = true;
    denyBtn.disabled = true;
    actions.innerHTML = `<span style="font-size:11px;color:${approved ? "var(--accent)" : "var(--error)"};">${approved ? "Approved" : "Denied"}</span>`;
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

modelSelect.addEventListener("change", async () => {
  if (modelSelect.value) renderState(await window.wzd.selectModel(modelSelect.value));
});
document.getElementById("syncSkillsBtn")!.addEventListener("click", async () => {
  try {
    const { state } = await window.wzd.syncSkills();
    renderState(state);
    appendToolPill("Synced wzdlabs/wzd-skills");
  } catch (error) {
    appendToolPill(`Sync failed: ${error instanceof Error ? error.message : String(error)}`, true);
  }
});
document.getElementById("pickWorkspaceBtn")!.addEventListener("click", async () => {
  renderState(await window.wzd.pickFolder("workspace"));
});
document.getElementById("pickAssetsBtn")!.addEventListener("click", async () => {
  renderState(await window.wzd.pickFolder("assets"));
});
document.getElementById("clearAssetsBtn")!.addEventListener("click", async () => {
  renderState(await window.wzd.clearAssets());
});
document.getElementById("attachImageBtn")!.addEventListener("click", async () => {
  const picked = await window.wzd.pickImages();
  pendingImages.push(...picked);
  renderAttachments();
});
document.getElementById("clearChatBtn")!.addEventListener("click", async () => {
  await window.wzd.clearHistory();
  messagesEl.innerHTML = "";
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
promptInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    void handleSend();
  }
});

void window.wzd.bootstrap().then((state) => {
  renderState(state);
  appendAssistantMessage("Ready. Select a skill on the left, mount a client workspace/assets folder, or open the Browser pane to inspect a live page.");
});

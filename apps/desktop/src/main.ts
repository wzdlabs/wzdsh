import { app, BrowserWindow, dialog, ipcMain, shell } from "electron";
import { randomUUID } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import { homedir } from "node:os";
import { basename, join, resolve } from "node:path";
import {
  ConnectorSchema,
  FileConnectorRepository,
  FileModelProfileRepository,
  loadSkillCatalog,
  loadSkillDocument,
  removeConnector,
  selectModelProfile,
  upsertConnector,
  type AgentEvent,
  type ApprovalRequest,
  type ImageAttachment,
  type ModelProfile,
} from "../../../packages/agent-core/src";
import {
  createProviderClient,
  detectImageMimeType,
  McpToolManager,
  PlatformSecretStore,
  resolveSkillsLocation,
  SkillsAgent,
  syncSkillsRepo,
  type ExecutableTool,
} from "../../../packages/agent-runtime/src";

const wzdRoot = process.env.WZD_HOME?.trim() || join(homedir(), ".wzd");
const modelRepository = new FileModelProfileRepository(join(wzdRoot, "models.json"));
const connectorRepository = new FileConnectorRepository(join(wzdRoot, "connectors.json"));
const secrets = new PlatformSecretStore();
const mcpManager = new McpToolManager();

let mainWindow: BrowserWindow | null = null;
let agent: SkillsAgent | null = null;
let activeProfile: ModelProfile | null = null;
let workspaceDir = join(homedir(), "Desktop");
let assetsDir: string | null = null;
let activeSkillName: string | null = null;
let skillsDir = join(wzdRoot, "skills");
let mcpToolCount = 0;
let mcpWarnings: string[] = [];

const pendingApprovals = new Map<string, (approved: boolean) => void>();
const pendingBrowserRequests = new Map<string, {
  resolve: (value: unknown) => void;
  reject: (error: Error) => void;
  timer: ReturnType<typeof setTimeout>;
}>();

function sendToRenderer(channel: string, payload: unknown): void {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send(channel, payload);
  }
}

function requestBrowserFromRenderer(action: "read_page" | "screenshot"): Promise<unknown> {
  if (!mainWindow || mainWindow.isDestroyed()) {
    return Promise.reject(new Error("Desktop window is not available."));
  }
  const requestId = randomUUID();
  return new Promise((resolvePromise, rejectPromise) => {
    const timer = setTimeout(() => {
      pendingBrowserRequests.delete(requestId);
      rejectPromise(new Error("Embedded browser pane did not respond. Make sure the Browser panel is open."));
    }, 15_000);
    pendingBrowserRequests.set(requestId, { resolve: resolvePromise, reject: rejectPromise, timer });
    sendToRenderer("wzd:browser-request", { requestId, action });
  });
}

function createEmbeddedBrowserTools(): ExecutableTool[] {
  return [
    {
      definition: {
        name: "browser_read_page",
        description: "Read the current URL, title, and visible text from the user's open embedded Browser pane in WZD Desktop (read-only).",
        approval: "auto",
        parameters: {
          type: "object",
          properties: {},
          additionalProperties: false,
        },
      },
      summarize: () => "embedded browser pane",
      execute: async () => {
        const result = await requestBrowserFromRenderer("read_page") as {
          url?: string;
          title?: string;
          text?: string;
          error?: string;
        };
        if (result?.error) throw new Error(result.error);
        return `URL: ${result.url ?? "unknown"}\nTitle: ${result.title ?? "unknown"}\n\n${(result.text ?? "").slice(0, 32_000)}`;
      },
    },
    {
      definition: {
        name: "browser_screenshot",
        description: "Capture a screenshot of the user's open embedded Browser pane in WZD Desktop for visual inspection.",
        approval: "auto",
        parameters: {
          type: "object",
          properties: {},
          additionalProperties: false,
        },
      },
      summarize: () => "capture embedded browser",
      execute: async () => {
        const result = await requestBrowserFromRenderer("screenshot") as {
          url?: string;
          base64?: string;
          error?: string;
        };
        if (result?.error || !result?.base64) {
          throw new Error(result?.error ?? "Could not capture browser screenshot.");
        }
        return {
          text: `Captured embedded browser screenshot (${result.url ?? "active tab"}).`,
          images: [{
            mimeType: "image/png",
            base64: result.base64,
            label: result.url ?? "browser.png",
          }],
        };
      },
    },
  ];
}

async function rebuildAgent(): Promise<void> {
  await mcpManager.dispose();
  const location = await resolveSkillsLocation({ wzdRoot });
  skillsDir = location.directory;

  const modelConfig = await modelRepository.load();
  activeProfile = modelConfig.profiles.find((item) => item.id === modelConfig.activeProfileId)
    ?? modelConfig.profiles[0]
    ?? null;

  const connectorsConfig = await connectorRepository.load();
  const loadedMcp = await mcpManager.loadTools(connectorsConfig.connectors);
  mcpToolCount = loadedMcp.tools.length;
  mcpWarnings = loadedMcp.warnings;

  if (!activeProfile) {
    agent = null;
    return;
  }

  let activeSkill = null;
  if (activeSkillName) {
    try {
      activeSkill = await loadSkillDocument(skillsDir, activeSkillName);
    } catch {
      activeSkillName = null;
    }
  }

  agent = new SkillsAgent({
    client: createProviderClient(activeProfile, secrets),
    workspaceDir,
    skillsDir,
    assetsDir,
    activeSkill,
    extraTools: [...createEmbeddedBrowserTools(), ...loadedMcp.tools],
    approve: (request: ApprovalRequest) => {
      const requestId = randomUUID();
      return new Promise<boolean>((resolveApproval) => {
        pendingApprovals.set(requestId, resolveApproval);
        sendToRenderer("wzd:approval-request", { requestId, ...request });
      });
    },
    events: {
      emit: (event: AgentEvent) => sendToRenderer("wzd:event", event),
    },
  });
}

async function getStateSnapshot() {
  const modelConfig = await modelRepository.load();
  const connectorsConfig = await connectorRepository.load();
  const location = await resolveSkillsLocation({ wzdRoot });
  skillsDir = location.directory;
  const skills = await loadSkillCatalog(skillsDir);

  return {
    version: "0.3.0",
    workspaceDir,
    assetsDir,
    skillsDir,
    activeSkill: activeSkillName,
    skills,
    activeProfileId: modelConfig.activeProfileId,
    profiles: modelConfig.profiles,
    connectors: connectorsConfig.connectors,
    mcpToolCount,
    mcpWarnings,
  };
}

function desktopRoot(): string {
  // The bundler bakes __dirname in at build time, so resolve from the app root at runtime instead.
  return process.env.WZD_DESKTOP_ROOT?.trim() || app.getAppPath();
}

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1420,
    height: 900,
    minWidth: 1020,
    minHeight: 680,
    backgroundColor: "#0a0a0a",
    titleBarStyle: process.platform === "darwin" ? "hiddenInset" : "default",
    webPreferences: {
      preload: join(desktopRoot(), "dist", "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      webviewTag: true,
    },
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://") || url.startsWith("http://")) {
      void shell.openExternal(url);
    }
    return { action: "deny" };
  });

  void mainWindow.loadFile(join(desktopRoot(), "index.html"));
}

ipcMain.handle("wzd:bootstrap", async () => {
  await rebuildAgent();
  return getStateSnapshot();
});

ipcMain.handle("wzd:select-model", async (_event, profileId: string) => {
  const config = await modelRepository.load();
  const updated = selectModelProfile(config, profileId);
  await modelRepository.save(updated);
  const nextProfile = updated.profiles.find((item) => item.id === profileId) ?? null;
  activeProfile = nextProfile;
  if (nextProfile && agent) {
    agent.setClient(createProviderClient(nextProfile, secrets));
  } else {
    await rebuildAgent();
  }
  return getStateSnapshot();
});

ipcMain.handle("wzd:select-skill", async (_event, skillName: string | null) => {
  activeSkillName = skillName;
  if (agent) {
    if (skillName) await agent.activateSkill(skillName);
    else agent.clearSkill();
  }
  return getStateSnapshot();
});

ipcMain.handle("wzd:sync-skills", async () => {
  const result = await syncSkillsRepo({ wzdRoot });
  return { result, state: await getStateSnapshot() };
});

ipcMain.handle("wzd:pick-folder", async (_event, target: "workspace" | "assets") => {
  if (!mainWindow) return getStateSnapshot();
  const chosen = await dialog.showOpenDialog(mainWindow, {
    title: target === "workspace" ? "Choose Client Workspace (Read/Write Drafts)" : "Choose Assets Folder (Read-Only)",
    defaultPath: target === "workspace" ? workspaceDir : assetsDir ?? homedir(),
    properties: ["openDirectory", "createDirectory"],
  });
  if (!chosen.canceled && chosen.filePaths[0]) {
    const selected = resolve(chosen.filePaths[0]);
    if (target === "workspace") {
      workspaceDir = selected;
      agent?.setWorkspaceDir(selected);
    } else {
      assetsDir = selected;
      agent?.setAssetsDir(selected);
    }
  }
  return getStateSnapshot();
});

ipcMain.handle("wzd:clear-assets", async () => {
  assetsDir = null;
  agent?.setAssetsDir(null);
  return getStateSnapshot();
});

ipcMain.handle("wzd:pick-images", async () => {
  if (!mainWindow) return [];
  const chosen = await dialog.showOpenDialog(mainWindow, {
    title: "Attach Images for Vision Inspection",
    defaultPath: assetsDir ?? workspaceDir,
    properties: ["openFile", "multiSelections"],
    filters: [{ name: "Images", extensions: ["png", "jpg", "jpeg", "webp", "gif"] }],
  });
  if (chosen.canceled) return [];

  const attachments: ImageAttachment[] = [];
  for (const filePath of chosen.filePaths) {
    const mimeType = detectImageMimeType(filePath);
    if (!mimeType) continue;
    const info = await stat(filePath).catch(() => null);
    if (!info || info.size > 6 * 1024 * 1024) continue;
    const bytes = await readFile(filePath);
    attachments.push({
      mimeType,
      base64: bytes.toString("base64"),
      label: basename(filePath),
    });
  }
  return attachments;
});

ipcMain.handle("wzd:add-connector", async (_event, raw: {
  id: string;
  name: string;
  command: string;
  args: string[];
  approval: "confirm" | "auto";
}) => {
  const connector = ConnectorSchema.parse({
    id: raw.id.trim().toLowerCase(),
    name: raw.name.trim() || raw.id.trim(),
    transport: "stdio",
    command: raw.command.trim(),
    args: raw.args,
    env: {},
    enabled: true,
    approval: raw.approval,
  });
  const current = await connectorRepository.load();
  await connectorRepository.save(upsertConnector(current, connector));
  await rebuildAgent();
  return getStateSnapshot();
});

ipcMain.handle("wzd:toggle-connector", async (_event, id: string, enabled: boolean) => {
  const current = await connectorRepository.load();
  const target = current.connectors.find((item) => item.id === id);
  if (!target) throw new Error(`Connector does not exist: ${id}`);
  await connectorRepository.save(upsertConnector(current, { ...target, enabled }));
  await rebuildAgent();
  return getStateSnapshot();
});

ipcMain.handle("wzd:remove-connector", async (_event, id: string) => {
  const current = await connectorRepository.load();
  await connectorRepository.save(removeConnector(current, id));
  await rebuildAgent();
  return getStateSnapshot();
});

ipcMain.handle("wzd:send", async (_event, message: string, images?: ImageAttachment[]) => {
  if (!agent) {
    throw new Error("No model profile configured. Run `wzdsh models add` in Terminal first.");
  }
  return await agent.send(message, images);
});

ipcMain.handle("wzd:clear-history", async () => {
  agent?.clearHistory();
  return { ok: true };
});

ipcMain.on("wzd:approval-response", (_event, payload: { requestId: string; approved: boolean }) => {
  const resolver = pendingApprovals.get(payload.requestId);
  if (!resolver) return;
  pendingApprovals.delete(payload.requestId);
  resolver(Boolean(payload.approved));
});

ipcMain.on("wzd:browser-response", (_event, payload: { requestId: string; result?: unknown; error?: string }) => {
  const entry = pendingBrowserRequests.get(payload.requestId);
  if (!entry) return;
  pendingBrowserRequests.delete(payload.requestId);
  clearTimeout(entry.timer);
  if (payload.error) entry.reject(new Error(payload.error));
  else entry.resolve(payload.result);
});

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  void mcpManager.dispose();
  if (process.platform !== "darwin") app.quit();
});

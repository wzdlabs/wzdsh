import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("wzd", {
  bootstrap: () => ipcRenderer.invoke("wzd:bootstrap"),
  selectModel: (profileId: string) => ipcRenderer.invoke("wzd:select-model", profileId),
  selectSkill: (skillName: string | null) => ipcRenderer.invoke("wzd:select-skill", skillName),
  syncSkills: () => ipcRenderer.invoke("wzd:sync-skills"),
  pickFolder: (target: "workspace" | "assets") => ipcRenderer.invoke("wzd:pick-folder", target),
  clearAssets: () => ipcRenderer.invoke("wzd:clear-assets"),
  pickImages: () => ipcRenderer.invoke("wzd:pick-images"),
  addConnector: (payload: {
    id: string;
    name: string;
    command: string;
    args: string[];
    approval: "confirm" | "auto";
  }) => ipcRenderer.invoke("wzd:add-connector", payload),
  toggleConnector: (id: string, enabled: boolean) => ipcRenderer.invoke("wzd:toggle-connector", id, enabled),
  removeConnector: (id: string) => ipcRenderer.invoke("wzd:remove-connector", id),
  send: (message: string, images?: Array<{ mimeType: string; base64: string; label?: string }>) =>
    ipcRenderer.invoke("wzd:send", message, images),
  clearHistory: () => ipcRenderer.invoke("wzd:clear-history"),
  respondApproval: (requestId: string, approved: boolean) =>
    ipcRenderer.send("wzd:approval-response", { requestId, approved }),
  respondBrowser: (requestId: string, result?: unknown, error?: string) =>
    ipcRenderer.send("wzd:browser-response", { requestId, result, error }),
  onEvent: (listener: (event: unknown) => void) => {
    ipcRenderer.on("wzd:event", (_event, data) => listener(data));
  },
  onApprovalRequest: (listener: (request: unknown) => void) => {
    ipcRenderer.on("wzd:approval-request", (_event, data) => listener(data));
  },
  onBrowserRequest: (listener: (request: { requestId: string; action: "read_page" | "screenshot" }) => void) => {
    ipcRenderer.on("wzd:browser-request", (_event, data) => listener(data));
  },
});

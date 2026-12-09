const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("pulseDesk", {
  version: "1.0.0",
  ping: async () => {
    const result = await ipcRenderer.invoke("app:ping");
    return result;
  },
  checkWebsite: async (url) => {
    const result = await ipcRenderer.invoke("website:check", url);
    return result;
  },
});

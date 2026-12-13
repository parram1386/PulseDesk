const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("pulseDesk", {
  version: "1.0.0",
  checkWebsite: async (url, id) => {
    const result = await ipcRenderer.invoke("website:check", url, id);
    return result;
  },
  addWebsite: async (website) => {
    const result = await ipcRenderer.invoke("website:add", website);
    return result;
  },
  getWebsites: async () => {
    const result = await ipcRenderer.invoke("website:getAll");
    return result;
  },
  deleteWebsite: async (id) => {
    const result = await ipcRenderer.invoke("website:delete", id);
    return result;
  },
});

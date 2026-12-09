const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.loadFile("src/renderer/index.html");
}

ipcMain.handle("website:check", async (event, url) => {
  try {
    const options = {
      signal: AbortSignal.timeout(5000),
    };
    const startTime = performance.now();

    if (typeof url !== "string") {
      throw new Error("URL must be a string");
    }
    const urlValidation = new URL(url);
    if (
      urlValidation.protocol !== "http:" &&
      urlValidation.protocol !== "https:"
    ) {
      throw new Error("Invalid Protocol");
    }
    const response = await fetch(url, options);
    const endTime = performance.now();
    const responseTime = Math.round(endTime - startTime);
    const status = {
      online: true,
      status: response.status,
      responseTime: responseTime,
    };

    return status;
  } catch (error) {
    const status = {
      online: false,
      status: null,
      responseTime: null,
    };
    return status;
  }
});
app.whenReady().then(() => {
  createWindow();
});

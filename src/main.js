const {
  initDatabase,
  addWebsite,
  getWebsites,
  deleteWebsite,
  updateWebsite,
} = require("./database/db");

const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
let db;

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

ipcMain.handle("website:check", async (event, url, id) => {
  let status;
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
    status = {
      online: true,
      status: response.status,
      responseTime: responseTime,
    };
  } catch (error) {
    status = {
      online: false,
      status: null,
      responseTime: null,
    };
  }
  updateWebsite(db, status, id);
  return status;
});
ipcMain.handle("website:add", (event, website) => {
  try {
    const result = addWebsite(db, website);
    return {
      success: result.changes === 1,
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "Failed to add website!",
    };
  }
});
ipcMain.handle("website:getAll", (event) => {
  const result = getWebsites(db);
  return result;
});

// delete from database
ipcMain.handle("website:delete", (event, id) => {
  try {
    if (typeof id !== "string" || !id.trim()) {
      throw new Error("Id must be a non-empty string");
    }
    const result = deleteWebsite(db, id);
    return { success: result.changes === 1 };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Failed to delete website!" };
  }
});

app.whenReady().then(() => {
  db = initDatabase();
  console.log(db);
  createWindow();
});

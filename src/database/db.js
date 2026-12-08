const Database = require("better-sqlite3");
const { app } = require("electron");
const path = require("node:path");

function initDatabase() {
  const dbPath = path.join(app.getPath("userData"), "pulsedesk.db");
  const db = new Database(dbPath);

  return db;
}

module.exports = { initDatabase };
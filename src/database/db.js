const Database = require("better-sqlite3");
const { app } = require("electron");
const path = require("node:path");

function initDatabase() {
  const dbPath = path.join(app.getPath("userData"), "pulsedesk.db");
  const db = new Database(dbPath);

  // create table
  const createWebsitesTable = `create table if not exists websites(
    id text not null,
    name text not null , 
    url text not null unique, 
    online integer ,
    responseTime integer ,
    status integer ,

    primary key(id)
      )`;
  db.exec(createWebsitesTable);
  console.table(db.pragma("table_info(websites)"));

  return db;
}

function addWebsite(db, website) {
  const stmt = db.prepare(`
    insert into websites(id , name , url)
    values(? , ? ,?)
    `);

  return stmt.run(website.id, website.name, website.url);
}
function getWebsites(db) {
  const stmt = db.prepare(`
    select * from websites
    `);
  return stmt.all();
}

function deleteWebsite(db, id) {
  const stmt = db.prepare(`
    DELETE FROM websites WHERE id = ?
  `);
  return stmt.run(id);
}
function updateWebsite(db, status, id) {
  const stmt = db.prepare(`
    UPDATE websites SET status = ? , online= ?, responseTime = ? where id = ?
    
    `);
  return stmt.run(
    status.status,
    Number(status.online),
    status.responseTime,
    id,
  );
}

module.exports = {
  initDatabase,
  addWebsite,
  getWebsites,
  deleteWebsite,
  updateWebsite,
};

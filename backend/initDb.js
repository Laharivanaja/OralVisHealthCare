const fs = require("fs");
const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("oralvis.db");

const sql = fs.readFileSync("db/init.sql", "utf-8");

db.exec(sql, (err) => {
  if (err) {
    console.error("Error running SQL:", err);
  } else {
    console.log("Database initialized successfully ✅");
  }
  db.close();
});

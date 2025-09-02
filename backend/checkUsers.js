const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./oralvis.db', (err) => {
  if (err) {
    console.error("❌ Error opening DB:", err);
  } else {
    console.log("✅ Connected to DB");
    db.all("SELECT id, email, password, role FROM users", [], (err, rows) => {
      if (err) {
        console.error("❌ Error querying:", err);
      } else {
        console.log("👤 Users in DB:");
        console.table(rows);
      }
      db.close();
    });
  }
});

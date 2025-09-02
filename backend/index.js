require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const authRoutes = require('./controllers/authController');
const scansRoutes = require('./controllers/scansController');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname,'uploads')));

// initialize DB
const DB_PATH = process.env.DB_PATH || './oralvis.db';
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) console.error('DB open error:', err);
  else console.log('Connected to SQLite DB:', DB_PATH);
});
app.set('db', db);

// create tables if missing
const initSql = fs.readFileSync(path.join(__dirname,'db','init.sql'),'utf8');
db.exec(initSql, (err) => {
  if (err) console.error('DB init error:', err);
  else console.log('DB initialized');
});

app.use('/api/auth', authRoutes);
app.use('/api/scans', scansRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));

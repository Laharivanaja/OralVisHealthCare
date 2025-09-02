// Seed script to create two users: Technician and Dentist
require('dotenv').config();
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

const DB_PATH = process.env.DB_PATH || './oralvis.db';
const db = new sqlite3.Database(DB_PATH);

const users = [
  { email: 'tech1@example.com', password: 'TechPass123', role: 'Technician' },
  { email: 'dent1@example.com', password: 'DentPass123', role: 'Dentist' }
];

db.serialize(() => {
  users.forEach(u => {
    const hashed = bcrypt.hashSync(u.password, 10);
    db.run('INSERT OR IGNORE INTO users (email,password,role) VALUES (?,?,?)', [u.email, hashed, u.role], function(err) {
      if (err) console.error('Insert err', err);
      else console.log('Inserted/ignored user:', u.email);
    });
  });
});

db.close();

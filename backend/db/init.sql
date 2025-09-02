PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('Technician','Dentist'))
);

CREATE TABLE IF NOT EXISTS scans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  patientName TEXT NOT NULL,
  patientId TEXT NOT NULL,
  scanType TEXT,
  region TEXT,
  imageUrl TEXT NOT NULL,
  uploadDate TEXT NOT NULL,
  uploadedBy INTEGER,
  FOREIGN KEY (uploadedBy) REFERENCES users(id)
);

const express = require('express');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const fs = require('fs');
const path = require('path');
const { verifyToken, requireRole } = require('../middleware/auth');
const router = express.Router();

// multer - store temp files in uploads/
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname,'..','uploads'));
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + Math.round(Math.random()*1e9);
    cb(null, unique + '-' + file.originalname);
  }
});
const upload = multer({ storage, fileFilter: (req,file,cb) => {
  const ok = /jpeg|jpg|png/.test(file.mimetype);
  cb(null, ok);
}});

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET
});

// POST /api/scans/upload (Technician only)
router.post('/upload', verifyToken, requireRole('Technician'), upload.single('image'), async (req, res) => {
  try {
    const db = req.app.get('db');
    if (!req.file) return res.status(400).json({ msg: 'Image required' });
    const filePath = req.file.path;

    // upload to Cloudinary
    const result = await cloudinary.uploader.upload(filePath, { folder: 'oralvis_scans' });

    // remove temp file
    fs.unlink(filePath, (err) => { if (err) console.warn('temp delete err', err); });

    const { patientName, patientId, scanType, region } = req.body;
    const imageUrl = result.secure_url;
    const uploadDate = new Date().toISOString();
    db.run(
      `INSERT INTO scans (patientName, patientId, scanType, region, imageUrl, uploadDate, uploadedBy)
       VALUES (?,?,?,?,?,?,?)`,
      [patientName, patientId, scanType, region, imageUrl, uploadDate, req.user.id],
      function(err) {
        if (err) return res.status(500).json({ msg: 'DB insert error' });
        res.json({ id: this.lastID, patientName, patientId, scanType, region, imageUrl, uploadDate });
      }
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Upload failed' });
  }
});

// GET /api/scans (Dentist only)
router.get('/', verifyToken, requireRole('Dentist'), (req, res) => {
  const db = req.app.get('db');
  db.all('SELECT * FROM scans ORDER BY uploadDate DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ msg: 'DB error' });
    res.json(rows);
  });
});

module.exports = router;

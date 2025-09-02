const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const SECRET = process.env.JWT_SECRET || 'supersecret';

// POST /api/auth/login
router.post('/login', (req, res) => {
  const db = req.app.get('db');
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ msg: 'Email & password required' });

  db.get('SELECT id, email, password, role FROM users WHERE email = ?', [email], (err, user) => {
    if (err) return res.status(500).json({ msg: 'DB error' });
    if (!user) return res.status(401).json({ msg: 'Invalid credentials' });

    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) return res.status(401).json({ msg: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: '8h' });
    res.json({ token, role: user.role, email: user.email });
  });
});

// POST /api/auth/register (dev use)
router.post('/register', (req, res) => {
  const db = req.app.get('db');
  const { email, password, role } = req.body;
  if (!email || !password || !role) return res.status(400).json({ msg: 'Missing fields' });
  if (!['Technician','Dentist'].includes(role)) return res.status(400).json({ msg: 'Invalid role' });

  const hashed = bcrypt.hashSync(password, 10);
  db.run('INSERT INTO users (email,password,role) VALUES (?,?,?)', [email, hashed, role], function(err) {
    if (err) return res.status(500).json({ msg: 'DB error or duplicate email' });
    res.json({ id: this.lastID, email, role });
  });
});

module.exports = router;

const express = require('express');
const router = express.Router();

const scans = [
  {
    id: 1,
    patientName: "John Doe",
    patientId: "P001",
    scanType: "X-Ray",
    region: "Molar",
    uploadDate: new Date(),
    imageUrl: "https://via.placeholder.com/300x200.png?text=Scan+1"
  },
  {
    id: 2,
    patientName: "Jane Smith",
    patientId: "P002",
    scanType: "CT",
    region: "Upper Jaw",
    uploadDate: new Date(),
    imageUrl: "https://via.placeholder.com/300x200.png?text=Scan+2"
  }
];

router.get('/', (req, res) => {
  res.json(scans);
});

module.exports = router;

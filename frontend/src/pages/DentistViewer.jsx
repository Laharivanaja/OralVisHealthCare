import { useEffect, useState } from 'react';
import axios from '../api/axios';
import jsPDF from 'jspdf';

export default function DentistViewer() {
  const [scans, setScans] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get('/scans');
        setScans(res.data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  const downloadPdf = async (scan) => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Patient: ' + scan.patientName, 10, 20);
    doc.text('Patient ID: ' + scan.patientId, 10, 32);
    doc.text('Scan Type: ' + (scan.scanType || ''), 10, 44);
    doc.text('Region: ' + (scan.region || ''), 10, 56);
    doc.text('Date: ' + new Date(scan.uploadDate).toLocaleString(), 10, 68);

    try {
      const r = await fetch(scan.imageUrl);
      const blob = await r.blob();
      const reader = new FileReader();
      reader.onload = function() {
        doc.addImage(reader.result, 'JPEG', 10, 80, 180, 120);
        doc.save(`scan-${scan.id}.pdf`);
      };
      reader.readAsDataURL(blob);
    } catch (err) {
      console.error('Image fetch failed', err);
      doc.save(`scan-${scan.id}.pdf`);
    }
  };

  return (
    <div>
      <h2>Dentist — Scans</h2>
      <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12}}>
        {scans.map(s => (
          <div key={s.id} style={{border:'1px solid #ddd', padding:8}}>
            <img src={s.imageUrl} alt={s.patientName} style={{width:'100%', height:150, objectFit:'cover'}} />
            <div><strong>{s.patientName}</strong></div>
            <div>ID: {s.patientId}</div>
            <div>Type: {s.scanType}</div>
            <div>Date: {new Date(s.uploadDate).toLocaleString()}</div>
            <div style={{marginTop:8}}>
              <button onClick={()=>window.open(s.imageUrl,'_blank')}>View Full</button>{' '}
              <button onClick={()=>downloadPdf(s)}>Download Report</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

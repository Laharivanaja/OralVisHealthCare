import { useState } from 'react';
import axios from '../api/axios';

export default function TechnicianUpload() {
  const [form, setForm] = useState({ patientName:'', patientId:'', scanType:'RGB', region:'Frontal' });
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return setMsg('Please choose an image');

    const data = new FormData();
    data.append('patientName', form.patientName);
    data.append('patientId', form.patientId);
    data.append('scanType', form.scanType);
    data.append('region', form.region);
    data.append('image', file);

    try {
      const res = await axios.post('/scans/upload', data, { headers: { 'Content-Type': 'multipart/form-data' }});
      setMsg('Uploaded successfully: ' + res.data.id);
      setForm({ patientName:'', patientId:'', scanType:'RGB', region:'Frontal' });
      setFile(null);
    } catch (err) {
      setMsg(err?.response?.data?.msg || 'Upload error');
    }
  };

  return (
    <div style={{maxWidth:700, margin:'0 auto'}}>
      <h2>Technician — Upload Scan</h2>
      <form onSubmit={submit} style={{display:'grid', gap:10}}>
        <input placeholder="Patient name" value={form.patientName} onChange={e=>setForm({...form,patientName:e.target.value})} />
        <input placeholder="Patient ID" value={form.patientId} onChange={e=>setForm({...form,patientId:e.target.value})} />
        <select value={form.scanType} onChange={e=>setForm({...form,scanType:e.target.value})}>
          <option value="RGB">RGB</option>
        </select>
        <select value={form.region} onChange={e=>setForm({...form,region:e.target.value})}>
          <option>Frontal</option>
          <option>Upper Arch</option>
          <option>Lower Arch</option>
        </select>
        <input type="file" accept="image/*" onChange={e=>setFile(e.target.files[0])} />
        <button>Upload</button>
      </form>
      <p style={{color:'#060'}}>{msg}</p>
    </div>
  );
}

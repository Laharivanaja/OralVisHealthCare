import { useState } from 'react';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [err,setErr] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/auth/login', { email, password });
      localStorage.setItem('oralvis_token', res.data.token);
      if (res.data.role === 'Technician') nav('/technician');
      else nav('/dentist');
    } catch (err) {
      setErr(err?.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <div style={{maxWidth:420, margin:'0 auto'}}>
      <h2>Login</h2>
      <form onSubmit={submit} style={{display:'grid', gap:10}}>
        <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" placeholder="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button>Login</button>
      </form>
      <div style={{color:'red',marginTop:10}}>{err}</div>
      <div style={{marginTop:12,fontSize:13,color:'#555'}}>
        Test credentials (seeded):<br/>Technician: tech1@example.com / TechPass123<br/>Dentist: dent1@example.com / DentPass123
      </div>
    </div>
  );
}

import { Outlet, Link } from 'react-router-dom';
export default function App(){
  return (
    <div style={{maxWidth:1000, margin:'20px auto', fontFamily:'Arial, sans-serif'}}>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1>OralVis Healthcare</h1>
        <nav>
          <Link to="/login">Login</Link>
        </nav>
      </header>
      <main style={{marginTop:20}}>
        <Outlet />
      </main>
    </div>
  );
}

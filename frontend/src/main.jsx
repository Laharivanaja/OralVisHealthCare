import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import LoginPage from './pages/LoginPage';
import TechnicianUpload from './pages/TechnicianUpload';
import DentistViewer from './pages/DentistViewer';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<LoginPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="technician" element={<TechnicianUpload />} />
        <Route path="dentist" element={<DentistViewer />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

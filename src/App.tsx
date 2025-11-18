// src/App.tsx
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import AddClient from './pages/AddClient';
import ClientDetail from './pages/ClientDetail';
import Claims from './pages/Claims'; // NEW
import RegisterClaimOverlay from './pages/RegisterClaimOverlay';
import ClaimDetail from './pages/ClaimDetail';

// Wrapper component to provide onClose handler for RegisterClaimOverlay
function RegisterClaimOverlayWrapper() {
  const navigate = useNavigate();
  return <RegisterClaimOverlay onClose={() => navigate('/claims')} />;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/add-client" element={<AddClient />} />
        <Route path="/clients/:id" element={<ClientDetail />} />
        <Route path="/claims" element={<Claims />} /> 
        <Route path="/new-claim" element={<RegisterClaimOverlayWrapper />} /> 
        <Route path="/claims/:id" element={<ClaimDetail />} />

      </Routes>
    </Router>
  );
}

export default App;

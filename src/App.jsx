import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import Error403 from './pages/Error403';
import NotFound from './pages/NotFound';

function App() {
  const [currentRole, setCurrentRole] = useState('guest');

  return (
    <Router>
      <div style={{ backgroundColor: "#222", color: "white", padding: "15px", textAlign: "center" }}>
        <span style={{ marginRight: "15px" }}>Поточний користувач: <strong>{currentRole.toUpperCase()}</strong></span>
        <button onClick={() => setCurrentRole('guest')} style={{ marginRight: "5px", fontWeight: currentRole === 'guest' ? 'bold' : 'normal' }}>1. Увійти як Гість</button>
        <button onClick={() => setCurrentRole('user')} style={{ marginRight: "5px", fontWeight: currentRole === 'user' ? 'bold' : 'normal' }}>2. Увійти як Користувач</button>
        <button onClick={() => setCurrentRole('admin')} style={{ fontWeight: currentRole === 'admin' ? 'bold' : 'normal' }}>3. Увійти як Адмін</button>
      </div>

      <header style={{ padding: "15px", borderBottom: "1px solid #ccc", display: "flex", justifyContent: "center", gap: "20px" }}>
        <Link to="/">Головна</Link>
        <Link to="/profile">Особистий кабінет</Link>
        <Link to="/admin">Адмінка</Link>
      </header>

      <main style={{ padding: "30px", maxWidth: "800px", margin: "0 auto" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          
          <Route path="/profile" element={
            <ProtectedRoute userRole={currentRole} allowedRoles={['user', 'admin']}>
              <Profile />
            </ProtectedRoute>
          } />

          <Route path="/admin" element={
            <ProtectedRoute userRole={currentRole} allowedRoles={['admin']}>
              <Admin />
            </ProtectedRoute>
          } />

          {/* Технічні сторінки помилок */}
          <Route path="/403" element={<Error403 />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
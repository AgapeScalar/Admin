import React from 'react';
import { Link } from 'react-router-dom';

const Error403 = () => {
  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1 style={{ fontSize: "72px", color: "#dc3545", margin: "0" }}>403</h1>
      <h2>Доступ заборонено</h2>
      <p style={{ color: "#666" }}>У вас немає достатньо прав для перегляду цієї сторінки.</p>
      <Link to="/">
        <button style={{ padding: "10px 20px", cursor: "pointer", marginTop: "15px" }}>
          Повернутися на головну
        </button>
      </Link>
    </div>
  );
};

export default Error403;
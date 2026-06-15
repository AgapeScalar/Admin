import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1 style={{ fontSize: "72px", margin: "0", color: "#dc3545" }}>404</h1>
      <h2>Сторінку не знайдено або товар не існує</h2>
      <p style={{ color: "#777", marginBottom: "30px" }}>
        Можливо, ви ввели неправильну адресу або товар було видалено.
      </p>
      <button 
        onClick={() => navigate('/')} 
        style={{ 
          padding: "12px 24px", 
          fontSize: "16px", 
          cursor: "pointer", 
          backgroundColor: "#007bff", 
          color: "white", 
          border: "none", 
          borderRadius: "5px" 
        }}
      >
        Повернутися на головну
      </button>
    </div>
  );
};

export default NotFound;
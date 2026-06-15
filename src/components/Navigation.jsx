import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation = () => {
  const linkStyle = ({ isActive }) => ({
    margin: "0 15px",
    textDecoration: "none",
    color: isActive ? "#007bff" : "#333",
    fontWeight: isActive ? "bold" : "normal"
  });

  return (
    <header style={{ padding: "20px", borderBottom: "1px solid #ccc", backgroundColor: "#f8f9fa" }}>
      <nav style={{ display: "flex", justifyContent: "center" }}>
        <NavLink to="/" style={linkStyle}>Головна</NavLink>
        <NavLink to="/about" style={linkStyle}>Про нас</NavLink>
        <NavLink to="/catalog" style={linkStyle}>Каталог</NavLink>
      </nav>
    </header>
  );
};

export default Navigation;
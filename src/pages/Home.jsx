import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Вітаємо у нашому інтернет-магазині!</h1>
      <p style={{ maxWidth: "600px", margin: "20px auto", color: "#555" }}>
        Найкращі гаджети за найвигіднішими цінами. Швидка доставка та гарантія якості на кожен товар.
      </p>
      
      {/* Акційний банер */}
      <div style={{
        background: "linear-gradient(45deg, #ff416c, #ff4b2b)",
        color: "white",
        padding: "40px",
        borderRadius: "10px",
        margin: "30px auto",
        maxWidth: "500px"
      }}>
        <h2>🔥 ГАРЯЧА АКЦІЯ 🔥</h2>
        <p>Знижки до -30% на всі навушники цього тижня!</p>
      </div>

      <Link to="/catalog">
        <button style={{ padding: "12px 24px", fontSize: "16px", cursor: "pointer", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "5px" }}>
          Перейти в каталог ➔
        </button>
      </Link>
    </div>
  );
};

export default Home;
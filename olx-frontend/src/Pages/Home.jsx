import React, { useState } from "react";
import Register from "../Components/Register";
import Login from "../Components/Login";
import "./Home.css";

const Home = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-logo">OLX</div>
        <div className="navbar-links">
          <button onClick={() => setShowLogin(false)} className={!showLogin ? "active" : ""}>
            Register
          </button>
          <button onClick={() => setShowLogin(true)} className={showLogin ? "active" : ""}>
            Login
          </button>
        </div>
      </nav>

      {/* Auth Forms */}
      <div className="auth-container">
        {showLogin ? <Login /> : <Register />}
      </div>
    </div>
  );
};

export default Home;

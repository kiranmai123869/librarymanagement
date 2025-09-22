import React from "react";
import "../CSS/Home.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div
      className="homepage-container"
      style={{
        background: "url('/images/h1.png') no-repeat center center fixed",
        backgroundSize: "cover"
      }}
    >
      <div className="content">
        <h1 className="title">Library Management System</h1>
        <p className="description">
          Welcome to the Library Management platform. Browse, borrow, and manage your books 
          online with ease. Access your account anytime from anywhere.
        </p>
        <div className="buttons">
          <button className="btn signup-btn" onClick={() => navigate("/s")}>
            Sign Up
          </button>
          <button className="btn login-btn" onClick={() => navigate("/l")}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
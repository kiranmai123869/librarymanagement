import React, { useState } from "react";
import "../CSS/Login.css";
import { BASEURL, callApi, setSession } from "../api";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLogin = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setMessage("Please fill all fields");
      return;
    }

    const data = JSON.stringify({
      email: formData.email,
      password: formData.password
    });

    callApi("POST", BASEURL + "users/signin", data, (res) => {
      const resp = res.split("::");
      if (resp[0] === "200") {
        const token = resp[1];  // JWT
        const role = resp[2];   // role from backend

        setSession("jwtToken", token, 1); // store JWT for 1 hour
        setSession("userRole", role, 1);

        // redirect based on role
        if (role === "1") window.location.href = "/a";
        else if (role === "2") window.location.href = "/librarian";
        else window.location.href = "/member";
      } else {
        setMessage(resp[1]);
      }
    });
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="input-field"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="input-field"
            required
          />
          <button type="submit" className="btn login-btn">
            Login
          </button>
        </form>
        {message && <p className="message">{message}</p>}
        <p className="signup-text">
          Don’t have an account? <a href="/s">Sign Up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
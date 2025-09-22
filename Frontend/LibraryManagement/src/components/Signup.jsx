import React, { useState } from "react";
import "../CSS/Signup.css";
import { BASEURL, callApi } from "../api";

const Signup = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "3" // default to Member
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSignup = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    const data = JSON.stringify({
      fullname: formData.fullname,
      email: formData.email,
      password: formData.password,
      role: parseInt(formData.role)
    });

    callApi("POST", BASEURL + "users/signup", data, (res) => {
      const resp = res.split("::");
      setMessage(resp[1]);
      if (resp[0] === "200") setTimeout(() => (window.location.href = "/l"), 2000);
    });
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h2>Create Account</h2>
        <form onSubmit={handleSignup}>
          <input
            type="text"
            name="fullname"
            placeholder="Full Name"
            value={formData.fullname}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
          <select name="role" value={formData.role} onChange={handleChange}>
            <option value="1">Admin</option>
            <option value="2">Librarian</option>
            <option value="3">Member</option>
          </select>
          <button type="submit">Sign Up</button>
        </form>
        {message && <p className="message">{message}</p>}
        <p className="redirect-text">
          Already have an account? <a href="/l">Login</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
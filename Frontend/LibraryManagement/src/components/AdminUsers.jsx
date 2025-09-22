import React, { useState, useEffect } from "react";
import axios from "axios";
import "../css/AdminUsers.css";

const BASE_URL = "http://localhost:8080/adminuser"; // Spring Boot backend URL

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    password: "",
    role: 0,
  });

  const [message, setMessage] = useState(""); // For showing alerts/messages

  // Fetch all users from backend
  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/all`);
      setUsers(response.data);
    } catch (err) {
      console.error("Error fetching users:", err);
      setMessage("Error fetching users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add new user
  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${BASE_URL}/signup, form`);
      
      // If backend returns the created user object
      if (response.data && response.data.fullname) {
        setMessage(`User ${response.data.fullname} added successfully!`);
      } else if (typeof response.data === "string") {
        setMessage(response.data); // if backend returns a string
      } else {
        setMessage("User added successfully!");
      }

      setForm({ fullname: "", email: "", password: "", role: 0 });
      fetchUsers();
    } catch (err) {
      console.error(err);
      setMessage("Error adding user");
    }
  };

  // Delete user by email
  const handleDelete = async (email) => {
    if (!window.confirm("Are you sure to delete this user?")) return;
    try {
      await axios.delete(`${BASE_URL}/delete/${email}`);
      setMessage(`User with email ${email} deleted successfully!`);
      fetchUsers();
    } catch (err) {
      console.error(err);
      setMessage("Error deleting user");
    }
  };

  return (
    <div className="admin-container">
      <h2>Manage Users</h2>

      {message && <div className="message-box">{message}</div>}

      <form className="user-form" onSubmit={handleAddUser}>
        <input
          type="text"
          name="fullname"
          placeholder="Full Name"
          value={form.fullname}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <select name="role" value={form.role} onChange={handleChange}>
          <option value={0}>USER</option>
          <option value={1}>ADMIN</option>
        </select>
        <button type="submit">Add User</button>
      </form>

      <table className="users-table">
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.email}>
              <td>{u.fullname}</td>
              <td>{u.email}</td>
              <td>{u.role === 1 ? "ADMIN" : "USER"}</td>
              <td>
                <button onClick={() => handleDelete(u.email)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminUsers;
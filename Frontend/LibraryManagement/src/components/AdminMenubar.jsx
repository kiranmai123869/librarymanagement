import React from "react";
import "../CSS/Dashboard.css";

const AdminMenubar = ({ onSelect }) => {
  return (
    <div className="admin-menubar">
      <h2 className="admin-logo">Admin Panel</h2>
      <ul className="admin-menu">
        <li><button onClick={() => onSelect("books")}>Manage Books</button></li>
        <li><button onClick={() => onSelect("users")}>Manage Users</button></li>
        <li><button onClick={() => onSelect("transactions")}>Manage Transactions</button></li>
      </ul>
    </div>
  );
};

export default AdminMenubar;
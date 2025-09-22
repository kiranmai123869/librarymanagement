import React, { useState } from "react";
import AdminMenubar from "../components/AdminMenubar";
import ManageBooks from "../components/ManageBooks";
import "../CSS/Dashboard.css";
import AdminUsers from "./AdminUsers";
import AdminTransactions from "./AdminTransactions";

const AdminDashboard = () => {
  const [selected, setSelected] = useState("books");

  return (
    <div className="admin-dashboard">
      <AdminMenubar onSelect={setSelected} />
      <div className="admin-content">
        {selected === "books" && <ManageBooks />}
        {selected === "users" && <AdminUsers/>}
        {selected === "transactions" && <AdminTransactions/>}
      </div>
      
    </div>
  );
};

export default AdminDashboard;
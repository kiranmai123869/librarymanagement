import React, { useState } from "react";
import LibrarianMenubar from "./LibrarianMenubar";
import AdminTransactions from "./AdminTransactions";
import LibrarianTransactions from "./LibrarianTransactions";
import "../css/LibrarianDashboard.css";

const LibrarianDashboard = () => {
  const [selected, setSelected] = useState("transactions");

  return (
    <div className="librarian-dashboard">
      <LibrarianMenubar onSelect={setSelected} />
      <div className="librarian-content">
        {selected === "transactions" && <AdminTransactions />}
        {selected === "librarian" && <LibrarianTransactions />}
      </div>
    </div>
  );
};

export default LibrarianDashboard;
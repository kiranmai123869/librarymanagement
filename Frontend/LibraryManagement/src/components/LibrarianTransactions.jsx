import React, { useState, useEffect } from "react";
import axios from "axios";
import "../CSS/AdminTransactions.css";

const BASE_URL = "http://localhost:8080/librarian";

const LibrarianTransactions = () => {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({
    bookId: "",
    userEmail: "",
    issueDate: "",
    returnDate: "",
    status: "ISSUED",
  });

  const fetchRecords = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/all`);
      setRecords(response.data);
    } catch (err) {
      console.error("Error fetching records:", err);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddRecord = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${BASE_URL}/add, form`);
      alert(response.data);
      fetchRecords();
    } catch (err) {
      console.error(err);
      alert("Error adding record");
    }
  };

  const handleReturn = async (id) => {
    try {
      await axios.put(`${BASE_URL}/return/${id}`);
      fetchRecords();
    } catch (err) {
      console.error(err);
      alert("Error updating record");
    }
  };

  return (
    <div className="librarian-container">
      <h2>Librarian Transactions (Issue / Return)</h2>

      <form className="transaction-form" onSubmit={handleAddRecord}>
        <input
          type="text"
          name="bookId"
          placeholder="Book ID"
          value={form.bookId}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="userEmail"
          placeholder="User Email"
          value={form.userEmail}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="issueDate"
          value={form.issueDate}
          onChange={handleChange}
          required
        />
        <button type="submit">Issue Book</button>
      </form>

      <table className="transactions-table">
        <thead>
          <tr>
            <th>Book ID</th>
            <th>User Email</th>
            <th>Issue Date</th>
            <th>Return Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              <td>{r.bookId}</td>
              <td>{r.userEmail}</td>
              <td>{r.issueDate}</td>
              <td>{r.returnDate || "-"}</td>
              <td>{r.status}</td>
              <td>
                {r.status === "ISSUED" && (
                  <button onClick={() => handleReturn(r.id)}>Return</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LibrarianTransactions;
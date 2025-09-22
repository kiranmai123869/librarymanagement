import React, { useState, useEffect } from "react";
import axios from "axios";
import "../css/AdminTransactions.css";

const BASE_URL = "http://localhost:8080/admintransactions"; // backend URL

const AdminTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState({
    transactionId: "",
    userEmail: "",
    bookId: "",
    date: "",
    amount: "",
  });

  const [message, setMessage] = useState(""); // for success/error messages

  // Fetch all transactions
  const fetchTransactions = async () => {
    try {
      const response = await axios.get($`{BASE_URL}/all`);
      setTransactions(response.data);
    } catch (err) {
      console.error("Error fetching transactions:", err);
      setMessage("Error fetching transactions");
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Handle form input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add transaction
  const handleAddTransaction = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${BASE_URL}/add`, form);
      setMessage(response.data); // show success/error message
      setForm({ transactionId: "", userEmail: "", bookId: "", date: "", amount: "" });
      fetchTransactions();
    } catch (err) {
      console.error(err);
      setMessage("Error adding transaction");
    }
  };

  // Delete transaction
  const handleDelete = async (transactionId) => {
    if (!window.confirm("Are you sure you want to delete this transaction?")) return;
    try {
      const response = await axios.delete(`${BASE_URL}/delete/${transactionId}`);
      setMessage(response.data);
      fetchTransactions();
    } catch (err) {
      console.error(err);
      setMessage("Error deleting transaction");
    }
  };

  return (
    <div className="admin-container">
      <h2>Manage Transactions</h2>

      {message && <div className="message">{message}</div>}

      <form className="transaction-form" onSubmit={handleAddTransaction}>
        <input
          type="text"
          name="transactionId"
          placeholder="Transaction ID"
          value={form.transactionId}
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
          type="text"
          name="bookId"
          placeholder="Book ID"
          value={form.bookId}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          step="0.01"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Transaction</button>
      </form>

      <table className="transactions-table">
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>User Email</th>
            <th>Book ID</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.transactionId}>
              <td>{t.transactionId}</td>
              <td>{t.userEmail}</td>
              <td>{t.bookId}</td>
              <td>{t.date}</td>
              <td>{t.amount}</td>
              <td>
                <button onClick={() => handleDelete(t.transactionId)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminTransactions;
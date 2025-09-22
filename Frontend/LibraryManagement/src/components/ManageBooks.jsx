import React, { useState, useEffect } from "react";
import axios from "axios";
import "../CSS/ManageBooks.css";

const ManageBooks = () => {
  const [books, setBooks] = useState([]);
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    author: "",
    price: ""
  });
  const [isEditing, setIsEditing] = useState(false);

  // Fetch all books from backend
  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/books");
      setBooks(response.data);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      id: Number(formData.id),
      title: formData.title,
      author: formData.author,
      price: Number(formData.price)
    };

    if (isEditing) {
      try {
        await axios.put(`http://localhost:8080/api/books/${formData.id}`, payload);
        fetchBooks();
        resetForm();
      } catch (error) {
        console.error("Error updating book:", error);
        alert("Update failed");
      }
    } else {
      try {
        await axios.post("http://localhost:8080/api/books", payload);
        fetchBooks();
        resetForm();
      } catch (error) {
        console.error("Error adding book:", error);
        alert("Add failed");
      }
    }
  };

  const handleEdit = (book) => {
    setFormData(book);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/books/${id}`);
      fetchBooks();
    } catch (error) {
      console.error("Error deleting book:", error);
    }
  };

  const resetForm = () => {
    setFormData({ id: "", title: "", author: "", price: "" });
    setIsEditing(false);
  };

  return (
    <div className="manage-books">
      <h2>Manage Books</h2>

      <form className="book-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="id"
          placeholder="ID"
          value={formData.id}
          onChange={handleChange}
          disabled={isEditing}
          required
        />
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="author"
          placeholder="Author"
          value={formData.author}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <button type="submit">{isEditing ? "Update" : "Add"} Book</button>
        {isEditing && <button onClick={resetForm} type="button">Cancel</button>}
      </form>

      <table className="book-table">
        <thead>
          <tr>
            <th>ID</th><th>Title</th><th>Author</th><th>Price</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.length === 0 ? (
            <tr><td colSpan="5">No data available</td></tr>
          ) : (
            books.map((book) => (
              <tr key={book.id}>
                <td>{book.id}</td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.price}</td>
                <td>
                  <button onClick={() => handleEdit(book)}>Edit</button>
                  <button onClick={() => handleDelete(book.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageBooks;
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../api';
import { useNavigate, useParams } from 'react-router-dom';

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [authors, setAuthors] = useState([]);

  useEffect(() => {
    axios.get(`${API_BASE_URL}books/${id}/`).then(res => setBook(res.data));
    axios.get(`${API_BASE_URL}authors/`).then(res => setAuthors(res.data));
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBook(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`${API_BASE_URL}books/${id}/`, book)
      .then(() => {
        alert("Book updated!");
        navigate(`/books/${id}`);
      })
      .catch(err => {
        console.error(err);
        alert("Failed to update book.");
      });
  };

  if (!book) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto py-6 px-4">
      <h2 className="text-2xl font-bold mb-6">✏️ Edit Book</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block font-medium mb-1">Title</label>
          <input type="text" name="title" value={book.title} onChange={handleChange} className="w-full p-2 border rounded" />
        </div>

        <div>
          <label className="block font-medium mb-1">Description</label>
          <textarea name="description" value={book.description} onChange={handleChange} className="w-full p-2 border rounded" />
        </div>

        <div>
          <label className="block font-medium mb-1">Published Date</label>
          <input type="date" name="published_date" value={book.published_date} onChange={handleChange} className="w-full p-2 border rounded" />
        </div>

        <div className="flex items-center space-x-2">
          <input type="checkbox" name="available" checked={book.available} onChange={handleChange} />
          <label className="font-medium">Available</label>
        </div>

        <div>
          <label className="block font-medium mb-1">Author</label>
          <select name="author" value={book.author} onChange={handleChange} className="w-full p-2 border rounded">
            {authors.map(author => (
              <option key={author.id} value={author.id}>{author.name}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditBook;

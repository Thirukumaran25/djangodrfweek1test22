import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../api';

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);

  useEffect(() => {
    axios.get(`${API_BASE_URL}books/${id}/`)
      .then(res => setBook(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      axios.delete(`${API_BASE_URL}books/${id}/`)
        .then(() => {
          alert("Book deleted.");
          navigate('/');
        })
        .catch(err => {
          console.error(err);
          alert("Failed to delete book.");
        });
    }
  };

  if (!book) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4">{book.title}</h2>
      <p className="text-gray-700 mb-2"><b>Author:</b> {book.author_name}</p>
      <p className="text-gray-700 mb-2"><b>Description:</b> {book.description}</p>
      <p className="text-gray-700 mb-2"><b>Published:</b> {book.published_date}</p>
      <p className="text-gray-700 mb-6"><b>Available:</b> {book.available ? 'Yes' : 'No'}</p>

      <div className="flex space-x-4">
        <Link to={`/books/${id}/edit`} className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600">
          ✏️ Edit
        </Link>
        <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
          🗑 Delete
        </button>
        <Link to="/" className="ml-auto text-blue-600 hover:underline">⬅ Back to list</Link>
      </div>
    </div>
  );
};

export default BookDetail;

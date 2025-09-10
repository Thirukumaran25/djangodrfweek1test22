import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../api';
import { Link } from 'react-router-dom';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [authorFilter, setAuthorFilter] = useState('');

  useEffect(() => {
    let url = `${API_BASE_URL}books/`;
    if (authorFilter) url += `?author=${authorFilter}`;

    axios.get(url)
      .then(res => setBooks(res.data))
      .catch(err => console.error(err));
  }, [authorFilter]);

  return (
    <div className="max-w-3xl mx-auto py-6 px-4">
      <h2 className="text-2xl font-bold mb-4">📚 Library Books</h2>

      <input
        type="text"
        placeholder="Filter by author name..."
        value={authorFilter}
        onChange={(e) => setAuthorFilter(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
      />

      <ul className="space-y-3">
        {books.map(book => (
          <li key={book.id} className="p-4 bg-white shadow rounded hover:bg-gray-50">
            <Link to={`/books/${book.id}`} className="text-lg font-medium text-blue-600 hover:underline">
              {book.title}
            </Link>
            <p className="text-sm text-gray-500">by {book.author_name}</p>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <Link to="/books/create" className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          ➕ Add New Book
        </Link>
      </div>
    </div>
  );
};

export default BookList;

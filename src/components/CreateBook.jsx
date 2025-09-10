import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../api';
import { useNavigate } from 'react-router-dom';

const CreateBook = () => {
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: '',
    description: '',
    published_date: '',
    available: true,
    author: '',
  });

  const [authors, setAuthors] = useState([]);
  const [showNewAuthor, setShowNewAuthor] = useState(false);
  const [newAuthor, setNewAuthor] = useState({
    name: '',
    bio: '',
  });

  useEffect(() => {
    axios.get(`${API_BASE_URL}authors/`)
      .then(res => setAuthors(res.data))
      .catch(err => console.error('Failed to load authors:', err));
  }, []);

  const handleBookChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBook(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAuthorChange = (e) => {
    const { name, value } = e.target;
    setNewAuthor(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let authorId = book.author;

      if (showNewAuthor) {
        const res = await axios.post(`${API_BASE_URL}authors/`, newAuthor);
        authorId = res.data.id;
      }

      await axios.post(`${API_BASE_URL}books/`, {
        ...book,
        author: authorId,
      });

      alert('Book created!');
      navigate('/');
    } catch (err) {
      console.error(err);
      alert('Failed to create book. Check inputs.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-6 px-4">
      <h2 className="text-2xl font-bold mb-6">➕ Create a New Book</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block font-medium mb-1">Title</label>
          <input type="text" name="title" value={book.title} onChange={handleBookChange} className="w-full p-2 border rounded" required />
        </div>

        <div>
          <label className="block font-medium mb-1">Description</label>
          <textarea name="description" value={book.description} onChange={handleBookChange} className="w-full p-2 border rounded" required />
        </div>

        <div>
          <label className="block font-medium mb-1">Published Date</label>
          <input type="date" name="published_date" value={book.published_date} onChange={handleBookChange} className="w-full p-2 border rounded" required />
        </div>

        <div className="flex items-center space-x-2">
          <input type="checkbox" name="available" checked={book.available} onChange={handleBookChange} />
          <label className="font-medium">Available</label>
        </div>

        <div className="flex items-center space-x-2">
          <input type="checkbox" checked={showNewAuthor} onChange={() => setShowNewAuthor(!showNewAuthor)} />
          <label className="font-medium">Add New Author</label>
        </div>

        {showNewAuthor ? (
          <>
            <div>
              <label className="block font-medium mb-1">Author Name</label>
              <input type="text" name="name" value={newAuthor.name} onChange={handleAuthorChange} className="w-full p-2 border rounded" required />
            </div>
            <div>
              <label className="block font-medium mb-1">Author Bio</label>
              <textarea name="bio" value={newAuthor.bio} onChange={handleAuthorChange} className="w-full p-2 border rounded" />
            </div>
          </>
        ) : (
          <div>
            <label className="block font-medium mb-1">Select Author</label>
            <select name="author" value={book.author} onChange={handleBookChange} className="w-full p-2 border rounded" required>
              <option value="">-- Choose Author --</option>
              {authors.map(author => (
                <option key={author.id} value={author.id}>{author.name}</option>
              ))}
            </select>
          </div>
        )}

        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
          Create Book
        </button>
      </form>
    </div>
  );
};

export default CreateBook;

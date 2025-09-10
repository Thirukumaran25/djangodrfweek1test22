import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BookList from './components/BookList';
import CreateBook from './components/CreateBook';
import BookDetail from './components/BookDetail';
import EditBook from './components/EditBook';



function App() {
  return (
    <>
      <Router>
      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/books/create" element={<CreateBook />} />
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="/books/:id/edit" element={<EditBook />} />
      </Routes>
    </Router>
    </>
  )
}

export default App

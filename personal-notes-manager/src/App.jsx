import { useState, useEffect } from 'react';
import axios from 'axios';
import AddNote from './components/AddNote';
import NoteList from './components/NoteList';
import AddBookmark from './components/AddBookmark';
import BookmarkList from './components/BookmarkList';
import SearchBar from './components/SearchBar';
import { Routes, Route, Navigate } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';

function MainApp({ user }) {
  const [noteRefresh, setNoteRefresh] = useState(false);
  const [bookmarkRefresh, setBookmarkRefresh] = useState(false);
  const [notes, setNotes] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);

  const handleNoteAdded = () => setNoteRefresh((prev) => !prev);
  const handleBookmarkAdded = () => setBookmarkRefresh((prev) => !prev);

  const handleSearch = async (type, query) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/search`, {
        params: { type, query },
      });

      if (type === 'notes') {
        setNotes(response.data);
        alert(response.data.length > 0 ? 'Results found!' : 'No results found.');
      } else if (type === 'bookmarks') {
        setBookmarks(response.data);
        alert(response.data.length > 0 ? 'Results found!' : 'No results found.');
      }
    } catch (error) {
      console.error('Search error:', error);
      alert('Error while searching.');
    }
  };

  return (
    <div>
      <h1>Welcome, {user.username}</h1>
      <button
        onClick={() => {
          localStorage.removeItem('user');
          window.location.reload();
        }}
      >
        Logout
      </button>
      <SearchBar onSearch={handleSearch} />
      <AddNote onNoteAdded={handleNoteAdded} />
      <NoteList refresh={noteRefresh} overrideNotes={notes} />
      <hr />
      <AddBookmark onBookmarkAdded={handleBookmarkAdded} />
      <BookmarkList refresh={bookmarkRefresh} overrideBookmarks={bookmarks} />
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login onLogin={setUser} />} />
      <Route
        path="/"
        element={user ? <MainApp user={user} /> : <Navigate to="/register" />}
      />
    </Routes>
  );
}

export default App;

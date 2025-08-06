import { useState } from 'react';
import AddNote from './AddNote';
import NoteList from './NoteList';
import AddBookmark from './AddBookmark';
import BookmarkList from './BookmarkList';
import SearchBar from './SearchBar';

const Dashboard = ({ setIsAuthenticated }) => {
  const [noteRefresh, setNoteRefresh] = useState(false);
  const [bookmarkRefresh, setBookmarkRefresh] = useState(false);

  const [notes, setNotes] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);

  const handleNoteAdded = () => setNoteRefresh((prev) => !prev);
  const handleBookmarkAdded = () => setBookmarkRefresh((prev) => !prev);

  const handleSearch = async (type, query) => {
    try {
      const response = await fetch(`http://localhost:5000/api/search?type=${type}&query=${query}`);
      const data = await response.json();

      if (type === 'notes') {
        setNotes(data);
        alert(data.length ? 'Results found!' : 'No results found.');
      } else {
        setBookmarks(data);
        alert(data.length ? 'Results found!' : 'No results found.');
      }
    } catch (err) {
      alert('Error while searching.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    window.location.href = '/login';
  };

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2">
          Logout
        </button>
      </div>

      <SearchBar onSearch={handleSearch} />

      <AddNote onNoteAdded={handleNoteAdded} />
      <NoteList refresh={noteRefresh} overrideNotes={notes} />

      <hr className="my-6" />

      <AddBookmark onBookmarkAdded={handleBookmarkAdded} />
      <BookmarkList refresh={bookmarkRefresh} overrideBookmarks={bookmarks} />
    </div>
  );
};

export default Dashboard;


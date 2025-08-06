import { useEffect, useState } from 'react';
import { getAllBookmarks, deleteBookmark, updateBookmark } from '../services/bookmarkService';

const BookmarkList = ({ refresh }) => {
  const [bookmarks, setBookmarks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', url: '', description: '' });

  useEffect(() => {
    const fetchBookmarks = async () => {
      const data = await getAllBookmarks();
      setBookmarks(data);
    };
    fetchBookmarks();
  }, [refresh]);

  const handleDelete = async (id) => {
    await deleteBookmark(id);
    setBookmarks((prev) => prev.filter((bm) => bm._id !== id));
  };

  const handleEditClick = (bookmark) => {
    setEditId(bookmark._id);
    setEditForm({
      title: bookmark.title,
      url: bookmark.url,
      description: bookmark.description || '',
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const updated = await updateBookmark(editId, editForm);
    setBookmarks((prev) =>
      prev.map((bm) => (bm._id === updated._id ? updated : bm))
    );
    setEditId(null);
  };

  return (
    <div className="container mt-4" style={{ fontFamily: 'Segoe UI, sans-serif' }}>
      <h4 className="mb-4">🔗 Bookmarks</h4>
      {bookmarks.map((bookmark) => (
        <div key={bookmark._id} className="card mb-3 shadow-sm">
          <div className="card-body">
            {editId === bookmark._id ? (
              <form onSubmit={handleEditSubmit}>
                <div className="mb-3">
                  <label className="form-label">Title</label>
                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    value={editForm.title}
                    onChange={handleEditChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">URL</label>
                  <input
                    type="url"
                    name="url"
                    className="form-control"
                    value={editForm.url}
                    onChange={handleEditChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    name="description"
                    className="form-control"
                    value={editForm.description}
                    onChange={handleEditChange}
                    rows="3"
                  ></textarea>
                </div>
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-success btn-sm">Save</button>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setEditId(null)}>
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <h5 className="card-title">{bookmark.title}</h5>
                <p className="card-text">{bookmark.description}</p>
                <a
                  href={bookmark.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="d-block text-decoration-underline text-primary mb-2"
                >
                  {bookmark.url}
                </a>
                <div className="d-flex gap-2">
                  <button className="btn btn-warning btn-sm" onClick={() => handleEditClick(bookmark)}>
                    Edit
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(bookmark._id)}>
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default BookmarkList;

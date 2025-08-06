import { useState } from 'react';
import { createBookmark } from '../services/bookmarkService';

const AddBookmark = ({ onBookmarkAdded }) => {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const bookmarkData = { title, url, description };
    await createBookmark(bookmarkData);
    onBookmarkAdded();
    setTitle('');
    setUrl('');
    setDescription('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card shadow-sm p-4 mb-4"
      style={{ fontFamily: 'Segoe UI, sans-serif' }}
    >
      <h4 className="card-title mb-3">🔖 Add Bookmark</h4>

      {/* Title Field */}
      <div className="mb-3">
        <label className="form-label">Title</label>
        <input
          type="text"
          className="form-control"
          placeholder="Enter bookmark title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      {/* URL Field */}
      <div className="mb-3">
        <label className="form-label">URL</label>
        <input
          type="url"
          className="form-control"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />
      </div>

      {/* Description Field */}
      <div className="mb-3">
        <label className="form-label">Description <span className="text-muted">(optional)</span></label>
        <textarea
          className="form-control"
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="3"
        ></textarea>
      </div>

      {/* Submit Button */}
      <button type="submit" className="btn btn-primary">
        ➕ Add Bookmark
      </button>
    </form>
  );
};

export default AddBookmark;

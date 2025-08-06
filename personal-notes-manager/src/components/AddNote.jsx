import { useState } from 'react';
import { createNote } from '../services/noteService';

const AddNote = ({ onNoteAdded }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const noteData = { title, content };
    const newNote = await createNote(noteData);
    onNoteAdded(newNote);
    setTitle('');
    setContent('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card shadow-sm p-4 mb-5 mt-5 "
      style={{ fontFamily: 'Segoe UI, sans-serif' }}
    >
      <h4 className="card-title mb-3 mt-5">Add a New Note</h4>

      {/* Title Field */}
      <div className="mb-3">
        <label className="form-label">Title</label>
        <input
          type="text"
          className="form-control"
          placeholder="Enter note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      {/* Content Field */}
      <div className="mb-3">
        <label className="form-label">Content</label>
        <textarea
          className="form-control"
          placeholder="Enter note content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="5"
          required
        ></textarea>
      </div>

      {/* Submit Button */}
      <button type="submit" className="btn btn-primary">
         Add Note
      </button>
    </form>
  );
};

export default AddNote;

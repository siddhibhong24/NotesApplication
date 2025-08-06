import { useEffect, useState } from 'react';
import { getAllNotes, deleteNote, updateNote } from '../services/noteService';

const NoteList = ({ refresh }) => {
  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  useEffect(() => {
    const fetchNotes = async () => {
      const data = await getAllNotes();
      setNotes(data);
    };
    fetchNotes();
  }, [refresh]);

  const handleDelete = async (id) => {
    await deleteNote(id);
    setNotes(notes.filter((note) => note._id !== id));
  };

  const startEdit = (note) => {
    setEditId(note._id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  const handleUpdate = async () => {
    const updated = await updateNote(editId, { title: editTitle, content: editContent });
    setNotes(notes.map((n) => (n._id === editId ? updated : n)));
    setEditId(null);
    setEditTitle('');
    setEditContent('');
  };

  return (
    <div className="container mt-4">
      {notes.map((note) => (
        <div key={note._id} className="card mb-3 shadow-sm">
          <div className="card-body">
            {editId === note._id ? (
              <>
                <input
                  type="text"
                  className="form-control mb-2"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  placeholder="Edit Title"
                />
                <textarea
                  className="form-control mb-2"
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  placeholder="Edit Content"
                />
                <div className="d-flex gap-2">
                  <button className="btn btn-success btn-sm" onClick={handleUpdate}>
                    Save
                  </button>
                  <button className="btn btn-secondary btn-sm" onClick={() => setEditId(null)}>
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <h5 className="card-title">{note.title}</h5>
                <p className="card-text">{note.content}</p>
                <div className="mt-2 d-flex gap-2">
                  <button className="btn btn-warning btn-sm" onClick={() => startEdit(note)}>
                    Edit
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(note._id)}>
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

export default NoteList;

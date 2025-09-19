import React, { useState } from 'react';
import axios from 'axios';
import './NoteCard.css';

function NoteCard({ note, fetchNotes, token }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [description, setDescription] = useState(note.description);

  const handleDelete = async () => {
    await axios.delete(`http://localhost:5000/api/notes/${note._id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchNotes();
  };

  const handleUpdate = async () => {
    await axios.put(`http://localhost:5000/api/notes/${note._id}`, { title, description }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setEditing(false);
    fetchNotes();
  };

  return (
    <div className="note-card">
      {editing ? (
        <>
          <input value={title} onChange={e => setTitle(e.target.value)} />
          <textarea value={description} onChange={e => setDescription(e.target.value)} />
          <button onClick={handleUpdate}>Save</button>
        </>
      ) : (
        <>
          <h3>{note.title}</h3>
          <p>{note.description}</p>
          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={handleDelete}>Delete</button>
        </>
      )}
    </div>
  );
}

export default NoteCard;

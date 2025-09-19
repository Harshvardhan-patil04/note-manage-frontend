import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';
import NoteCard from '../components/NoteCard';

function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const token = localStorage.getItem('token');

  const fetchNotes = async () => {
    const res = await axios.get('http://localhost:5000/api/notes', {
      headers: { Authorization: `Bearer ${token}` }
    });
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleAddNote = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/notes', { title, description }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setTitle(''); 
    setDescription('');
    fetchNotes();
  };

  return (
    <div className="dashboard-container">
      <h2>Your Notes</h2>
      <form className="note-form" onSubmit={handleAddNote}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          required
        />
        <button type="submit">Add Note</button>
      </form>
      <div className="notes-grid">
        {notes.map(note => (
          <NoteCard key={note._id} note={note} fetchNotes={fetchNotes} token={token} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;

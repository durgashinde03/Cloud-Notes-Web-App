
import { useEffect, useState } from "react";
import { fetchNotes, deleteNote } from "../lib/api";
import NoteCard from "../components/NoteCard";

export default function Home() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    fetchNotes().then(setNotes);
  }, []);

  const handleDelete = async (id) => {
    await deleteNote(id);
    setNotes(notes.filter(note => note.noteId !== id));
  };

  return (
    <div>
      <h1>Cloud Notes</h1>
      {notes.map(note => (
        <NoteCard key={note.noteId} note={note} onDelete={() => handleDelete(note.noteId)} />
      ))}
    </div>
  );
}

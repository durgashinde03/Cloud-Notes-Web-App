// lib/api.js

let notes = [
  { noteId: "1", title: "Sample Note 1", content: "This is a sample note." },
  { noteId: "2", title: "Sample Note 2", content: "This is another sample note." }
];

export async function fetchNotes() {
  return notes;
}

export async function addNote(note) {
  notes.push(note);
  return note;
}

export async function updateNote(note) {
  notes = notes.map(n => n.noteId === note.noteId ? note : n);
  return note;
}

export async function deleteNote(noteId) {
  notes = notes.filter(n => n.noteId !== noteId);
  return { message: "Deleted" };
}

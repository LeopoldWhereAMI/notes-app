import type { Note } from '../types/note';

async function getNotes(): Promise<Note[]> {
  const res = await fetch('/api/notes');

  if (!res.ok) {
    throw new Error('Failed to fetch notes');
  }

  return res.json();
}

async function createNote(title: string, content: string): Promise<Note> {
  const res = await fetch('/api/notes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title,
      content,
    }),
  });

  if (!res.ok) {
    throw new Error('Failed to fetch notes');
  }

  return res.json();
}

async function deleteNote(id: number) {
  const res = await fetch(`/api/notes/${id}`, {
    method: 'DELETE',
  });

  if (!res.ok) {
    throw new Error('Failed to delete note');
  }
}

export { createNote, getNotes, deleteNote };

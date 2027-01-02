import { useEffect, useState } from 'react';

import styles from './App.module.scss';
import { getNotes } from './features/notes/api/note';
import NoteForm from './features/notes/components/NoteForm/NoteForm';
import NotesList from './features/notes/components/NotesList/NotesList';
import NotesSectionHeader from './features/notes/components/NotesSectionHeader/NotesSectionHeader';
import type { Note } from './features/notes/types/note';
import Header from './layout/Header/Header';

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNotes() {
      setLoading(true);
      setError(null);

      try {
        const data = await getNotes();
        setNotes(data);
      } catch (error_) {
        setError(error_ instanceof Error ? error_.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }
    void fetchNotes();
  }, []);

  if (loading) {
    return <p>Loading notes...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      {/* Header */}
      <Header />
      {/* Main */}
      <main className={styles.container}>
        <section className={styles.formSection}>
          <NoteForm onCreated={(note) => setNotes((prev) => [...prev, note])} />
        </section>

        <section className={styles.notesSection}>
          <NotesSectionHeader notesCount={notes.length} />
          <NotesList notes={notes} />
        </section>
      </main>
    </div>
  );
}

export default App;

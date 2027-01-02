import { useState } from 'react';

import { createNote } from '@/features/notes/api/note';

import type { Note } from '../../types/note';
import styles from './NoteForm.module.scss';

type Props = {
  onCreated: (note: Note) => void;
};

export default function NoteForm({ onCreated }: Props) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    if (title.trim().length === 0) {
      setError('Заголовок не должен быть пустым');
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const note = await createNote(title, content);

      onCreated(note);

      setTitle('');
      setContent('');
    } catch (error_) {
      setError(error_ instanceof Error ? error_.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
    >
      <div className={styles.field}>
        <label className={styles.label} htmlFor="title">
          Введите заголовок для заметки
        </label>
        <input
          className={styles.input}
          type="text"
          name="title"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="content">
          Введите текст заметки
        </label>
        <textarea
          className={styles.textarea}
          name="content"
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={5}
        />
      </div>

      {error && <p className={styles.error}>Error: {error}</p>}

      <button className={styles.button} type="submit" disabled={loading}>
        {loading ? 'Сохранение...' : 'Добавить'}
      </button>
    </form>
  );
}

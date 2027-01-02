import { Pencil, Trash } from 'lucide-react';

import type { Note } from '../../types/note';
import styles from './NoteCard.module.scss';

type Props = {
  note: Note;
};

export default function NoteCard({ note }: Props) {
  const formattedDate = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(note.createdAt));

  return (
    <article className={styles.note}>
      <h3 className={styles.noteTitle}>{note.title}</h3>
      <p className={styles.noteContent}>{note.content}</p>

      <div className={styles.footer}>
        <time className={styles.date} dateTime={note.createdAt}>
          {formattedDate}
        </time>

        <div className={styles.actions}>
          <button className={styles.actionButton} aria-label="Редактировать заметку">
            <Pencil size={16} strokeWidth={1.8} />
          </button>

          <button className={styles.actionButton} aria-label="Удалить заметку">
            <Trash size={16} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </article>
  );
}

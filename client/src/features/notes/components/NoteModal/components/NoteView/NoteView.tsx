import { formatDate } from '@/features/notes/utils/formatDate';
import styles from './NoteView.module.scss';
import type { Note } from '@/features/notes/types/note';
import { X } from 'lucide-react';

type Props = {
  note: Note;
  onClose: () => void;
};

export default function NoteView({ note, onClose }: Props) {
  return (
    <>
      <div className={styles.header}>
        <div className={styles.titleWrapper}>
          <h2 className={styles.title}>{note.title}</h2>
          <time className={styles.date} dateTime={note.createdAt}>
            {formatDate(note.createdAt)}
          </time>
        </div>

        <button className={styles.closeButton} onClick={onClose} aria-label="Закрыть">
          <X size={20} />
        </button>
      </div>

      <div className={styles.body}>
        <p className={styles.text}>{note.content}</p>
      </div>

      <div className={styles.footer}>
        <button onClick={onClose}>Закрыть</button>
      </div>
    </>
  );
}

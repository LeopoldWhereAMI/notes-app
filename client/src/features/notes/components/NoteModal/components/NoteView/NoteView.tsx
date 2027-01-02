import type { Note } from '@/features/notes/types/note';
import { formatDate } from '@/features/notes/utils/formatDate';
import CloseButton from '@/shared/ui/CloseButton/CloseButton';

import styles from './NoteView.module.scss';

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

        <CloseButton onClick={onClose} />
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

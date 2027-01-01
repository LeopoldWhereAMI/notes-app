import type { Note } from '../../types/note';
import styles from './NoteCard.module.scss';

type Props = {
  note: Note;
};

export default function NoteCard({ note }: Props) {
  return (
    <article className={styles.note}>
      <h3 className={styles.noteTitle}>{note.title}</h3>
      <p className={styles.noteContent}>{note.content}</p>
    </article>
  );
}

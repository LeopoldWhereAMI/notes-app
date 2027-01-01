import type { Note } from '../../types/note';
import NoteCard from '../NoteCard/NoteCard';
import styles from './NotesList.module.scss';

type Props = {
  notes: Note[];
};

export default function NotesList({ notes }: Props) {
  return (
    <div>
      {notes.length === 0 ? (
        <p className={styles.empty}>Заметок пока нет. Создайте первую!</p>
      ) : (
        <div className={styles.notesGrid}>
          {notes.map((note) => (
            <NoteCard note={note} key={note.id} />
          ))}
        </div>
      )}
    </div>
  );
}

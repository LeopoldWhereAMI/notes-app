import type { Note } from '../../types/note';
import NoteCard from '../NoteCard/NoteCard';
import styles from './NotesList.module.scss';

type Props = {
  notes: Note[];
  handleDeleted: (id: number) => void;
};

export default function NotesList({ notes, handleDeleted }: Props) {
  return (
    <div>
      {notes.length === 0 ? (
        <p className={styles.empty}>Заметок пока нет. Создайте первую!</p>
      ) : (
        <div className={styles.notesGrid}>
          {notes.map((note) => (
            <NoteCard note={note} key={note.id} onDeleted={handleDeleted} />
          ))}
        </div>
      )}
    </div>
  );
}

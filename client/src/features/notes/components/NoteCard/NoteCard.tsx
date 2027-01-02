import { Eye, Pencil, Trash } from 'lucide-react';
import { useState } from 'react';

import type { Note } from '../../types/note';
import { formatDate } from '../../utils/formatDate';
import NoteModal from '../NoteModal/NoteModal';
import styles from './NoteCard.module.scss';

type ModalMode = 'view' | 'edit' | 'delete';

type Props = {
  note: Note;
  onDeleted: (id: number) => void;
};

export default function NoteCard({ note, onDeleted }: Props) {
  const [modalMode, setModalMode] = useState<ModalMode | null>(null);

  return (
    <article className={styles.note}>
      <h3 className={styles.noteTitle}>{note.title}</h3>
      <p className={styles.noteContent}>{note.content}</p>

      <div className={styles.footer}>
        <time className={styles.date} dateTime={note.createdAt}>
          {formatDate(note.createdAt)}
        </time>

        <div className={styles.actions}>
          <button
            className={styles.actionButton}
            aria-label="Открыть заметку"
            title="Открыть заметку"
            onClick={() => setModalMode('view')}
          >
            <Eye size={16} strokeWidth={1.8} />
          </button>

          <button
            className={styles.actionButton}
            aria-label="Редактировать заметку"
            title="Редактировать заметку"
            onClick={() => setModalMode('edit')}
          >
            <Pencil size={16} strokeWidth={1.8} />
          </button>

          <button
            className={styles.actionButton}
            aria-label="Удалить заметку"
            title="Удалить заметку"
            onClick={() => setModalMode('delete')}
          >
            <Trash size={16} strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {modalMode && (
        <NoteModal
          note={note}
          mode={modalMode}
          onClose={() => setModalMode(null)}
          onDeleted={onDeleted}
        />
      )}
    </article>
  );
}

import { useEffect, useRef, useState } from 'react';

import { deleteNote } from '../../api/note';
import type { Note } from '../../types/note';
import NoteDeleteConfirm from './components/NoteDeleteConfirm/NoteDeleteConfirm';
import NoteView from './components/NoteView/NoteView';
import styles from './NoteModal.module.scss';

type Props = {
  note: Note;
  mode: 'view' | 'edit' | 'delete';
  onClose: () => void;
  onDeleted: (id: number) => void;
};

export default function NoteModal({ note, mode, onClose, onDeleted }: Props) {
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  async function handleDelete() {
    if (deleting) return;

    setDeleting(true);
    setDeleteError(null);

    try {
      await deleteNote(note.id);
      onDeleted(note.id);
      onClose();
    } catch {
      setDeleteError('Не удалось удалить заметку');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      onCancel={(e) => {
        if (deleting) {
          e.preventDefault();
          return;
        }

        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current && !deleting) {
          onClose();
        }
      }}
    >
      <div className={styles.content}>
        {mode === 'view' && <NoteView note={note} onClose={onClose} />}
        {mode === 'delete' && (
          <NoteDeleteConfirm
            note={note}
            onClose={onClose}
            onConfirm={handleDelete}
            deleting={deleting}
            error={deleteError}
          />
        )}
      </div>
    </dialog>
  );
}

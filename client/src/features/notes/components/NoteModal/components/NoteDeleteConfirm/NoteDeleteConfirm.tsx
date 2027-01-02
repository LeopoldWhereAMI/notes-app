import { AlertTriangle, X } from 'lucide-react';

import type { Note } from '@/features/notes/types/note';

import styles from './NoteDeleteConfirm.module.scss';

type Props = {
  note: Note;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  deleting: boolean;
  error: string | null;
};

export default function NoteDeleteConfirm({ note, onClose, onConfirm, deleting, error }: Props) {
  return (
    <>
      <div className={styles.header}>
        <h2 className={styles.title}>Удаление заметки</h2>

        <button
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Закрыть"
          disabled={deleting}
        >
          <X size={20} />
        </button>
      </div>

      <div className={styles.body}>
        <AlertTriangle size={32} className={styles.warningIcon} />

        <p className={styles.text}>
          Вы действительно хотите удалить заметку <strong>«{note.title}»</strong>?
        </p>

        <p className={styles.description}>Это действие нельзя отменить.</p>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
      </div>

      <div className={styles.footer}>
        <button className={styles.cancelButton} onClick={onClose} disabled={deleting}>
          Отмена
        </button>

        <button className={styles.deleteButton} onClick={onConfirm} disabled={deleting}>
          {deleting ? 'Удаление...' : 'Удалить'}
        </button>
      </div>
    </>
  );
}

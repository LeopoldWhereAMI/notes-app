import { Check, X } from 'lucide-react';
import styles from './Notification.module.scss';
import type { Dispatch, SetStateAction } from 'react';

type Props = {
  message: string;
  setNotification: Dispatch<SetStateAction<string | null>>;
};

export default function Notification({ message, setNotification }: Props) {
  return (
    <div className={styles.notification} role="status" aria-live="polite">
      <Check size={18} color="#55734e" />

      <span>{message}</span>

      <button
        className={styles.closeButton}
        aria-label="Закрыть"
        onClick={() => setNotification(null)}
      >
        <X size={16} />
      </button>
    </div>
  );
}

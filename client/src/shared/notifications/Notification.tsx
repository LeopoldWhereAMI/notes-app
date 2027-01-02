import { Check } from 'lucide-react';
import type { Dispatch, SetStateAction } from 'react';

import CloseButton from '../ui/CloseButton/CloseButton';
import styles from './Notification.module.scss';

type Props = {
  message: string;
  setNotification: Dispatch<SetStateAction<string | null>>;
};

export default function Notification({ message, setNotification }: Props) {
  return (
    <div className={styles.notification} role="status" aria-live="polite">
      <Check size={18} color="#55734e" />

      <span>{message}</span>

      <CloseButton onClick={() => setNotification(null)} />
    </div>
  );
}

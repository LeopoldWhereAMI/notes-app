import { X } from 'lucide-react';

import styles from './CloseButton.module.scss';

type Props = {
  onClick: () => void;
  size?: string;
};

export default function CloseButton({ onClick, size = '20' }: Props) {
  return (
    <button type="button" className={styles.closeButton} aria-label="Закрыть" onClick={onClick}>
      <X size={size} aria-hidden="true" />
    </button>
  );
}

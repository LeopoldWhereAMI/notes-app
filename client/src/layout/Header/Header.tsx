import { NotebookPen } from 'lucide-react';

import styles from './Header.module.scss';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="/" className={styles.logo}>
          <NotebookPen size={28} strokeWidth={1.8} />
          <span className={styles.title}>NoteSpace</span>
        </a>

        <p className={styles.description}>Личное пространство для заметок</p>
      </div>
    </header>
  );
}

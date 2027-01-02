import styles from './NotesSectionHeader.module.scss';

type Props = {
  notesCount: number;
};

export default function NotesSectionHeader({ notesCount }: Props) {
  return (
    <header className={styles.header}>
      <div className={styles.titleWrapper}>
        <h2 className={styles.title}>Мои заметки</h2>
        <span className={styles.count}>{notesCount}</span>
      </div>
    </header>
  );
}

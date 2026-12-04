import { useState } from 'react';
import type { FormEvent } from 'react';
import clsx from 'clsx';
import type { Priority, SortOrder } from '../types';
import styles from './TaskForm.module.css';

interface TaskFormProps {
  onAdd: (text: string, priority: Priority, date: string) => void;
  onToggleSort: () => void;
  sortOrder: SortOrder;
}

function TaskForm({ onAdd, onToggleSort, sortOrder }: TaskFormProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('normal');
  const [date, setDate] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim().length === 0) return;

    onAdd(text, priority, date);
    setText('');
    setPriority('normal');
    setDate('');
  };

  let sortLabel = 'Сортувати';
  if (sortOrder === 'asc') sortLabel = 'Сортування: А-Я';
  if (sortOrder === 'desc') sortLabel = 'Сортування: Я-А';

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        placeholder="Що потрібно зробити?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        autoComplete="off"
      />
      <select
        className={styles.select}
        value={priority}
        onChange={(e) => setPriority(e.target.value as Priority)}
        aria-label="Пріоритет"
      >
        <option value="low">Низький пріоритет</option>
        <option value="normal">Звичайний пріоритет</option>
        <option value="high">Високий пріоритет</option>
      </select>
      <input
        className={styles.date}
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        aria-label="Дедлайн"
      />
      <button type="submit" className={clsx(styles.button, styles.add)}>
        ＋ Додати
      </button>
      <button
        type="button"
        className={clsx(styles.button, styles.sort)}
        onClick={onToggleSort}
      >
        ⇅ {sortLabel}
      </button>
    </form>
  );
}

export default TaskForm;

import clsx from 'clsx';
import type { Priority, Todo } from '../types';
import styles from './TodoItem.module.css';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const priorityLabels: Record<Priority, string> = {
  low: 'Низький',
  normal: 'Звичайний',
  high: 'Високий',
};

const priorityBadgeClass: Record<Priority, string> = {
  low: styles.badgeLow,
  normal: styles.badgeNormal,
  high: styles.badgeHigh,
};

// 2026-12-04 -> 04.12.2026
function formatDate(date: string): string {
  const [year, month, day] = date.split('-');
  return `${day}.${month}.${year}`;
}

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  // дедлайн діє до кінця вибраного дня
  const isOverdue =
    !todo.completed &&
    todo.date !== '' &&
    new Date(`${todo.date}T23:59:59`) < new Date();

  return (
    <div
      className={clsx(styles.card, styles[todo.priority], {
        [styles.completed]: todo.completed,
        [styles.overdue]: isOverdue,
      })}
    >
      <label className={styles.label}>
        <input
          className={styles.checkbox}
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <div className={styles.content}>
          <span className={styles.text}>{todo.text}</span>
          <div className={styles.meta}>
            <span className={clsx(styles.badge, priorityBadgeClass[todo.priority])}>
              {priorityLabels[todo.priority]}
            </span>
            {todo.date && (
              <span className={clsx(styles.badge, styles.badgeDate)}>
                до {formatDate(todo.date)}
              </span>
            )}
            {isOverdue && (
              <span className={clsx(styles.badge, styles.badgeOverdue)}>
                Прострочено
              </span>
            )}
          </div>
        </div>
      </label>
      <button
        className={styles.delete}
        onClick={() => onDelete(todo.id)}
        title="Видалити задачу"
      >
        Видалити
      </button>
    </div>
  );
}

export default TodoItem;

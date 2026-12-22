import { useAppDispatch } from "../store/hooks";
import { deleteTask, toggleTask } from "../store/slices/tasksSlice";
import styles from "./TodoItem.module.css";
// src/components/TodoItem.tsx
import type { Task, Priority } from "../types";

interface TodoItemProps {
  task: Task;
}

const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Низький",
  normal: "Звичайний",
  high: "Високий",
};

// Обчислюємо поточну дату на рівні модуля для чистоти рендеру (react/purity)


const today = new Date().toLocaleDateString("sv-SE");

export function TodoItem({ task }: TodoItemProps) {
  const dispatch = useAppDispatch();
  const isOverdue = Boolean(
    !task.completed && (task.isOverdue || (task.date && task.date < today))
  );

  const itemClasses = [
    styles["todo-item"],
    styles['todo-item--' + task.priority],
    task.completed ? styles["todo-item--completed"] : "",
    isOverdue ? styles["todo-item--overdue"] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li className={itemClasses}>
      <label
        className={styles["todo-item__checkbox-label"]}
        title={task.completed ? "Позначити як невиконане" : "Позначити як виконане"}
      >
        <input
          type="checkbox"
          className={styles["todo-item__checkbox"]}
          checked={task.completed}
          aria-label={`Позначити "${task.text}" як ${
            task.completed ? "невиконане" : "виконане"
          }`}
          onChange={() => dispatch(toggleTask(task.id))}
        />
      </label>

      <div className={styles["todo-item__content"]}>
        <p className={styles["todo-item__text"]}>{task.text}</p>
        <div className={styles["todo-item__meta"]}>
          <span
            className={`${styles["todo-item__badge"]} ${styles['todo-item__badge--' + task.priority]}`}
          >
            {PRIORITY_LABELS[task.priority]}
          </span>
          {task.date && (
            <span
              className={`${styles["todo-item__date"]} ${
                isOverdue ? styles["todo-item__date--overdue"] : ""
              }`}
            >
              📅 {task.date}
              {isOverdue && (
                <span className={styles["todo-item__overdue-alert"]}>⚠️ Прострочено</span>
              )}
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        className={styles["todo-item__delete-btn"]}
        title="Видалити завдання"
        aria-label={`Видалити завдання "${task.text}"`}
        onClick={() => dispatch(deleteTask(task.id))}
      >
        🗑️
      </button>
    </li>
  );
}

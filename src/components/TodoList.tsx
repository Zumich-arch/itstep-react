import styles from "./TodoList.module.css";
// src/components/TodoList.tsx
import type { FilterStatus, Task } from "../types";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
  tasks: Task[];
  currentFilter: FilterStatus;
  onToggleTask: (id: number | string) => void;
  onDeleteTask: (id: number | string) => void;
}

const EMPTY_MESSAGES: Record<
  FilterStatus,
  { icon: string; title: string; subtitle: string }
> = {
  all: {
    icon: "✨",
    title: "Список завдань порожній",
    subtitle: "Додайте нове завдання вище, щоб розпочати свій продуктивний день!",
  },
  active: {
    icon: "🎉",
    title: "Немає активних завдань",
    subtitle: "Усі завдання виконано або додайте нове завдання у формі вище.",
  },
  completed: {
    icon: "📝",
    title: "Ще немає виконаних завдань",
    subtitle: "Позначте завдання виконаним, і воно з'явиться у цьому фільтрі.",
  },
};

export function TodoList({
  tasks,
  currentFilter,
  onToggleTask,
  onDeleteTask,
}: TodoListProps) {
  if (tasks.length === 0) {
    const emptyState = EMPTY_MESSAGES[currentFilter];

    return (
      <div className={styles["todo-list-empty"]}>
        <div className={styles["todo-list-empty__icon"]}>{emptyState.icon}</div>
        <h3 className={styles["todo-list-empty__title"]}>{emptyState.title}</h3>
        <p className={styles["todo-list-empty__subtitle"]}>{emptyState.subtitle}</p>
      </div>
    );
  }

  return (
    <ul className={styles["todo-list"]}>
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </ul>
  );
}

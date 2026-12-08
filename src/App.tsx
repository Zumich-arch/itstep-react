import styles from "./App.module.css";
// src/App.tsx
import { useState, useEffect, useMemo } from "react";
import { Header } from "./components/Header";
import { TaskForm } from "./components/TaskForm";
import { Counter } from "./components/Counter";
import { TodoList } from "./components/TodoList";
import type { Task, Priority, FilterStatus } from "./types";

const STORAGE_KEY = "tasks_pv511";

// Початкові мокові дані (використовуються, якщо localStorage ще порожній)
const DEFAULT_TASKS: Task[] = [
  {
    id: 1,
    text: "Опанувати контрольовані та неконтрольовані елементи",
    completed: false,
    priority: "high",
    date: "2026-11-14",
  },
  {
    id: 2,
    text: "Навчитись використовувати хук useRef для DOM-фокусу",
    completed: true,
    priority: "normal",
    date: "2026-11-13",
  },
];

export function App() {
  // 1. Стан завдань із лінивою ініціалізацією з localStorage
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_TASKS;
    } catch (error) {
      console.error("Помилка читання localStorage:", error);
      return DEFAULT_TASKS;
    }
  });

  // 2. Стан активного фільтра
  const [filter, setFilter] = useState<FilterStatus>("all");

  // 3. Автоматичне збереження в localStorage при будь-якій зміні tasks
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error("Помилка збереження в localStorage:", error);
    }
  }, [tasks]);

  // 4. Похідний стан (Derived State) — обчислюємо без додаткового useState
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const activeCount = total - completed;

  // 5. Синхронізація заголовка вкладки браузера з кількістю активних завдань
  useEffect(() => {
    document.title =
      activeCount > 0
        ? `(${activeCount}) Завдань залишилось | Task List`
        : "Всі справи виконано! 🎉 | Task List";
  }, [activeCount]);

  // 6. Додавання нового завдання
  const handleAddTask = (taskData: {
    text: string;
    priority: Priority;
    date: string;
  }) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text: taskData.text,
      priority: taskData.priority,
      date: taskData.date || undefined,
      completed: false,
    };

    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  // 7. Перемикання статусу виконання (імутабельно через .map())
  const handleToggleTask = (id: number | string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // 8. Видалення завдання (імутабельно через .filter())
  const handleDeleteTask = (id: number | string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  // 9. Відфільтрований список завдань
  const displayedTasks = useMemo(() => {
    if (filter === "active") return tasks.filter((t) => !t.completed);
    if (filter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  return (
    <main className={styles["app-container"]}>
      <Header />
      <TaskForm onAddTask={handleAddTask} />
      <Counter
        total={total}
        completed={completed}
        currentFilter={filter}
        onFilterChange={setFilter}
      />
      <TodoList
        tasks={displayedTasks}
        currentFilter={filter}
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
      />
    </main>
  );
}

export default App;

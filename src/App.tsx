import { useEffect } from "react";
import styles from "./App.module.css";
import { Counter } from "./components/Counter";
import { Header } from "./components/Header";
import { TaskForm } from "./components/TaskForm";
import { TaskStats } from "./components/TaskStats";
import { TodoList } from "./components/TodoList";
import { useAppSelector } from "./store/hooks";
import { selectCounts } from "./store/slices/tasksSlice";

export default function App() {
  const { active } = useAppSelector(selectCounts);

  useEffect(() => {
    document.title = active > 0
      ? "(" + active + ") Завдань залишилось | Task List"
      : "Всі справи виконано! | Task List";
  }, [active]);

  return (
    <main className={styles["app-container"]}>
      <Header />
      <TaskForm />
      <TaskStats />
      <TodoList />
      <Counter />
    </main>
  );
}

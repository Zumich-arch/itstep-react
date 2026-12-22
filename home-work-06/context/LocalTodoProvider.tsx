import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState, type ReactNode } from "react";
import { countTodos, type Todo } from "../types";
import { TodoContext } from "./TodoContext";

const key = "@pv511_todos";
const initialTodos: Todo[] = [
  { id: "task-1", text: "Підготувати план на тиждень", completed: false },
  { id: "task-2", text: "Перевірити навігацію", completed: false },
  { id: "task-3", text: "Створити перше завдання", completed: true },
];
let nextId = Date.now();

export function LocalTodoProvider({ children, demo = false }: { children: ReactNode; demo?: boolean }) {
  const [todos, setTodos] = useState(initialTodos);
  const [loading, setLoading] = useState(!demo);
  const [error, setError] = useState("");

  useEffect(() => {
    if (demo) return;
    AsyncStorage.getItem(key).then((raw) => {
      if (raw) setTodos(JSON.parse(raw) as Todo[]);
    }).catch(() => setError("Не вдалося прочитати список завдань."))
      .finally(() => setLoading(false));
  }, [demo]);

  useEffect(() => {
    if (!loading && !demo) {
      void AsyncStorage.setItem(key, JSON.stringify(todos))
        .catch(() => setError("Не вдалося зберегти завдання."));
    }
  }, [demo, loading, todos]);

  const value = {
    todos, loading, error, demo, stats: countTodos(todos),
    add: async (text: string) => {
      if (!text.trim()) return false;
      const id = String(++nextId);
      setTodos((items) => [{ id, text: text.trim(), completed: false }, ...items]);
      return true;
    },
    toggle: async (id: string) => {
      setTodos((items) => items.map((item) => item.id === id ? { ...item, completed: !item.completed } : item));
      return true;
    },
    update: async (id: string, text: string) => {
      if (!text.trim()) return false;
      setTodos((items) => items.map((item) => item.id === id ? { ...item, text: text.trim() } : item));
      return true;
    },
    remove: async (id: string) => {
      setTodos((items) => items.filter((item) => item.id !== id));
      return true;
    },
    clear: async (completedOnly: boolean) => {
      setTodos((items) => completedOnly ? items.filter((item) => !item.completed) : []);
      return true;
    },
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

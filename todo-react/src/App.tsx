import { useState, useEffect, useMemo } from "react";
import type { Todo } from "./types";
import {
  getTodos,
  addTodo,
  toggleTodo,
  updateTodoText,
  deleteTodo,
} from "./services/api";
import { Header } from "./components/Header";
import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      setError(
        "Не вдалося з'єднатися з json-server. Переконайтеся, що сервер запущено на порту 3000."
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    getTodos()
      .then((data) => {
        if (isMounted) {
          setTodos(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(
            "Не вдалося з'єднатися з json-server. Переконайтеся, що сервер запущено на порту 3000."
          );
        }
        console.error(err);
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleAdd = async (text: string) => {
    try {
      const newTodo = await addTodo(text);
      setTodos((prev) => [...prev, newTodo]);
    } catch (err) {
      alert("Не вдалося додати завдання. Перевірте з'єднання з сервером.");
      console.error(err);
    }
  };

  const handleToggle = async (id: string, completed: boolean) => {
    try {
      // Optimistic update
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed } : t))
      );
      await toggleTodo(id, completed);
    } catch (err) {
      // Revert on error
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: !completed } : t))
      );
      alert("Не вдалося оновити статус завдання.");
      console.error(err);
    }
  };

  const handleEdit = async (id: string, text: string) => {
    try {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, text } : t))
      );
      await updateTodoText(id, text);
    } catch (err) {
      fetchTodos();
      alert("Не вдалося оновити текст завдання.");
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setTodos((prev) => prev.filter((t) => t.id !== id));
      await deleteTodo(id);
    } catch (err) {
      fetchTodos();
      alert("Не вдалося видалити завдання.");
      console.error(err);
    }
  };

  const completedCount = useMemo(
    () => todos.filter((t) => t.completed).length,
    [todos]
  );

  return (
    <div className="app-container">
      <div className="todo-card">
        <Header totalCount={todos.length} completedCount={completedCount} />

        {error && (
          <div className="error-banner">
            <div className="error-content">
              <strong>⚠️ Помилка з'єднання:</strong>
              <p>{error}</p>
              <div className="server-tip">
                <code>cd server && npm start</code>
              </div>
            </div>
            <button className="retry-btn" onClick={fetchTodos}>
              Повторити
            </button>
          </div>
        )}

        <TodoForm onAdd={handleAdd} loading={loading} />

        {loading && todos.length === 0 ? (
          <div className="todo-loading">
            <div className="spinner"></div>
            <p>Завантаження завдань...</p>
          </div>
        ) : (
          <TodoList
            todos={todos}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        )}
      </div>
    </div>
  );
}

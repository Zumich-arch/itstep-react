import { useState, useEffect } from 'react';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import Counter from './components/Counter';
import TodoList from './components/TodoList';
import type { Todo, Priority, SortOrder } from './types';
import styles from './App.module.css';

// читаємо задачі з localStorage; старі записи без пріоритету і дедлайну доповнюємо
function loadTodos(): Todo[] {
  try {
    const saved = localStorage.getItem('todos');
    if (!saved) return [];
    const parsed: Partial<Todo>[] = JSON.parse(saved);
    return parsed.map((t) => ({
      id: t.id ?? Date.now(),
      text: t.text ?? '',
      completed: t.completed ?? false,
      priority: t.priority ?? 'normal',
      date: t.date ?? '',
    }));
  } catch {
    return [];
  }
}

function App() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [sortOrder, setSortOrder] = useState<SortOrder>('none');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    document.title = `Задач: ${todos.length} | Todo App`;
  }, [todos.length]);

  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.completed).length;

  const displayedTodos = [...todos].sort((a, b) => {
    if (sortOrder === 'asc') return a.text.localeCompare(b.text);
    if (sortOrder === 'desc') return b.text.localeCompare(a.text);
    return 0;
  });

  const handleAddTodo = (text: string, priority: Priority, date: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: trimmed,
      completed: false,
      priority,
      date,
    };

    setTodos((prev) => [...prev, newTodo]);
  };

  const handleDeleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const handleToggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleToggleSort = () => {
    setSortOrder((prev) => {
      if (prev === 'none') return 'asc';
      if (prev === 'asc') return 'desc';
      return 'none';
    });
  };

  return (
    <div className={styles.page}>
      <main className={styles.container}>
        <Header />
        <TaskForm
          onAdd={handleAddTodo}
          onToggleSort={handleToggleSort}
          sortOrder={sortOrder}
        />
        <Counter total={totalCount} completed={completedCount} />
        <TodoList
          todos={displayedTodos}
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
        />
      </main>
    </div>
  );
}

export default App;

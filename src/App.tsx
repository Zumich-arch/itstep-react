import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import type { Todo, SortOrder } from './types';

function loadTodos(): Todo[] {
  try {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function App() {
  // лінива ініціалізація: localStorage читається лише один раз
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [inputValue, setInputValue] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('none');

  // автозбереження при кожній зміні списку
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // заголовок вкладки браузера
  useEffect(() => {
    document.title = `Задач: ${todos.length} | Todo App`;
  }, [todos.length]);

  // похідні дані рахуємо під час рендеру, окремий стан не потрібен
  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.completed).length;

  const displayedTodos = [...todos].sort((a, b) => {
    if (sortOrder === 'asc') return a.text.localeCompare(b.text);
    if (sortOrder === 'desc') return b.text.localeCompare(a.text);
    return 0;
  });

  const handleAddTodo = () => {
    const text = inputValue.trim();
    if (text.length === 0) return;

    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
    setInputValue('');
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
    <main className="todo-app">
      <header className="app-header">
        <h1>Todo List</h1>
        <p className="subtitle">Організуй свої щоденні справи та завдання</p>
      </header>

      <TodoForm
        inputValue={inputValue}
        onInputChange={setInputValue}
        onAdd={handleAddTodo}
        onToggleSort={handleToggleSort}
        sortOrder={sortOrder}
      />

      <div className="counter">
        <span className="counter-label">Всього завдань:</span>
        <span id="todo-count">
          {totalCount}
          {completedCount > 0 && ` (виконано: ${completedCount})`}
        </span>
      </div>

      <TodoList
        todos={displayedTodos}
        onToggle={handleToggleTodo}
        onDelete={handleDeleteTodo}
      />
    </main>
  );
}

export default App;

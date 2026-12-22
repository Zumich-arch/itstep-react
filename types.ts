export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export interface Stats {
  total: number;
  active: number;
  completed: number;
  percentage: number;
}

export function countTodos(todos: Todo[]): Stats {
  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  return { total, completed, active: total - completed, percentage: total ? Math.round(completed * 100 / total) : 0 };
}

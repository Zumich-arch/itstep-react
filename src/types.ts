// Одна задача
export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

// Напрямок сортування: без сортування, А-Я або Я-А
export type SortOrder = 'none' | 'asc' | 'desc';

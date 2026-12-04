export type Priority = 'low' | 'normal' | 'high';

// Напрямок сортування: без сортування, А-Я або Я-А
export type SortOrder = 'none' | 'asc' | 'desc';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  priority: Priority;
  date: string; // дедлайн у форматі РРРР-ММ-ДД, порожній рядок — без дедлайну
}

import { createContext, useContext } from "react";
import type { Stats, Todo } from "../types";

export interface TodoState {
  todos: Todo[];
  stats: Stats;
  loading: boolean;
  error: string;
  demo?: boolean;
  add: (text: string) => Promise<boolean>;
  toggle: (id: string) => Promise<boolean>;
  update: (id: string, text: string) => Promise<boolean>;
  remove: (id: string) => Promise<boolean>;
  clear: (completedOnly: boolean) => Promise<boolean>;
}

export const TodoContext = createContext<TodoState | null>(null);

export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) throw new Error("TodoProvider is required");
  return context;
}

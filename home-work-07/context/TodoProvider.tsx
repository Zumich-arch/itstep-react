import { ConvexProvider, ConvexReactClient, useMutation, useQuery } from "convex/react";
import { useState, type ReactNode } from "react";
import { api } from "../convex/_generated/api";
import type { Id } from "../convex/_generated/dataModel";
import { countTodos } from "../types";
import { TodoContext } from "./TodoContext";
import { LocalTodoProvider } from "./LocalTodoProvider";

const url = process.env.EXPO_PUBLIC_CONVEX_URL?.trim();
const client = url ? new ConvexReactClient(url) : null;

function CloudTasks({ children }: { children: ReactNode }) {
  const todos = useQuery(api.todos.getTodos);
  const stats = useQuery(api.todos.getStats);
  const create = useMutation(api.todos.createTodo);
  const flip = useMutation(api.todos.toggleTodo);
  const edit = useMutation(api.todos.updateTodo);
  const erase = useMutation(api.todos.deleteTodo);
  const clearCompleted = useMutation(api.todos.clearCompleted);
  const clearAll = useMutation(api.todos.clearAll);
  const [error, setError] = useState("");

  async function run(action: () => Promise<unknown>) {
    setError("");
    try {
      await action();
      return true;
    } catch {
      setError("Convex не зміг виконати дію. Перевірте підключення та довжину тексту.");
      return false;
    }
  }

  return (
    <TodoContext.Provider value={{
      todos: todos?.map(({ _id, text, completed }) => ({ id: _id, text, completed })) ?? [],
      stats: stats ?? countTodos([]),
      loading: todos === undefined || stats === undefined,
      error,
      add: (text) => run(() => create({ text })),
      toggle: (id) => run(() => flip({ id: id as Id<"todos"> })),
      update: (id, text) => run(() => edit({ id: id as Id<"todos">, text })),
      remove: (id) => run(() => erase({ id: id as Id<"todos"> })),
      clear: (completedOnly) => run(() => completedOnly ? clearCompleted({}) : clearAll({})),
    }}>
      {children}
    </TodoContext.Provider>
  );
}

export function TodoProvider({ children }: { children: ReactNode }) {
  if (!client) return <LocalTodoProvider demo>{children}</LocalTodoProvider>;
  return <ConvexProvider client={client}><CloudTasks>{children}</CloudTasks></ConvexProvider>;
}

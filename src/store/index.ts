import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./slices/counterSlice";
import tasksReducer, { storageKey } from "./slices/tasksSlice";

export const store = configureStore({
  reducer: { counter: counterReducer, tasks: tasksReducer },
});

let previousTasks = store.getState().tasks.items;
store.subscribe(() => {
  const tasks = store.getState().tasks.items;
  if (tasks === previousTasks) return;
  previousTasks = tasks;
  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  } catch (error) {
    console.error("Не вдалося зберегти завдання", error);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

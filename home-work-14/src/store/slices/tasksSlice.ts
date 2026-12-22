import { createSelector, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "..";
import type { FilterStatus, Task } from "../../types";

export const storageKey = "tasks_pv511";
const defaults: Task[] = [
  { id: 1, text: "Опанувати Redux Toolkit", completed: false, priority: "high", date: "2026-11-14" },
  { id: 2, text: "Навчитись використовувати useRef", completed: true, priority: "normal" },
];

function loadTasks(): Task[] {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
    return Array.isArray(saved) ? saved : defaults;
  } catch {
    return defaults;
  }
}

interface TasksState {
  items: Task[];
  filter: FilterStatus;
}

const initialState: TasksState = { items: loadTasks(), filter: "all" };

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask(state, action: PayloadAction<Task>) {
      state.items.unshift(action.payload);
    },
    toggleTask(state, action: PayloadAction<Task["id"]>) {
      const task = state.items.find((item) => item.id === action.payload);
      if (task) task.completed = !task.completed;
    },
    deleteTask(state, action: PayloadAction<Task["id"]>) {
      state.items = state.items.filter((task) => task.id !== action.payload);
    },
    setFilter(state, action: PayloadAction<FilterStatus>) {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleTask, deleteTask, setFilter } = tasksSlice.actions;
export default tasksSlice.reducer;

export const selectAllTasks = (state: RootState) => state.tasks.items;
export const selectFilter = (state: RootState) => state.tasks.filter;

export const selectVisibleTasks = createSelector(
  [selectAllTasks, selectFilter],
  (tasks, filter) => {
    if (filter === "active") return tasks.filter((task) => !task.completed);
    if (filter === "completed") return tasks.filter((task) => task.completed);
    return tasks;
  },
);

export const selectCounts = createSelector([selectAllTasks], (tasks) => {
  const completed = tasks.filter((task) => task.completed).length;
  return { total: tasks.length, completed, active: tasks.length - completed };
});

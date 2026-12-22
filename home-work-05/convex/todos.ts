import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

function validateText(text: string) {
  const trimmed = text.trim();
  if (!trimmed || trimmed.length > 300) throw new Error("Введіть від 1 до 300 символів.");
  return trimmed;
}

export const getTodos = query({
  args: {},
  handler: (ctx) => ctx.db.query("todos").order("desc").collect(),
});

export const getStats = query({
  args: {},
  handler: async (ctx) => {
    const todos = await ctx.db.query("todos").collect();
    const total = todos.length;
    const completed = todos.filter((todo) => todo.completed).length;
    return { total, completed, active: total - completed, percentage: total ? Math.round(completed * 100 / total) : 0 };
  },
});

export const createTodo = mutation({
  args: { text: v.string() },
  handler: (ctx, { text }) => ctx.db.insert("todos", { text: validateText(text), completed: false, createdAt: Date.now() }),
});

export const toggleTodo = mutation({
  args: { id: v.id("todos") },
  handler: async (ctx, { id }) => {
    const todo = await ctx.db.get(id);
    if (todo) await ctx.db.patch(id, { completed: !todo.completed });
  },
});

export const updateTodo = mutation({
  args: { id: v.id("todos"), text: v.string() },
  handler: (ctx, { id, text }) => ctx.db.patch(id, { text: validateText(text) }),
});

export const deleteTodo = mutation({
  args: { id: v.id("todos") },
  handler: (ctx, { id }) => ctx.db.delete(id),
});

export const clearCompleted = mutation({
  args: {},
  handler: async (ctx) => {
    const todos = await ctx.db.query("todos").withIndex("by_completed", (q) => q.eq("completed", true)).collect();
    await Promise.all(todos.map((todo) => ctx.db.delete(todo._id)));
  },
});

export const clearAll = mutation({
  args: {},
  handler: async (ctx) => {
    const todos = await ctx.db.query("todos").collect();
    await Promise.all(todos.map((todo) => ctx.db.delete(todo._id)));
  },
});

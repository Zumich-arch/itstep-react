import { Platform } from "react-native";
import type { Todo } from "../types";

const host = Platform.OS === "android" ? "10.0.2.2" : "localhost";
const base = (process.env.EXPO_PUBLIC_API_URL?.trim() || "http://" + host + ":3000").replace(/\/$/, "");

async function request<T>(path = "", method = "GET", body?: object): Promise<T> {
  const response = await fetch(base + "/todos" + path, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) throw new Error("Сервер повернув HTTP " + response.status);
  if (method === "DELETE") return undefined as T;
  return response.json() as Promise<T>;
}

export const api = {
  list: () => request<Todo[]>(),
  add: (text: string) => request<Todo>("", "POST", { text, completed: false, createdAt: Date.now() }),
  update: (id: string, patch: Partial<Pick<Todo, "text" | "completed">>) =>
    request<Todo>("/" + encodeURIComponent(id), "PATCH", patch),
  remove: (id: string) => request<void>("/" + encodeURIComponent(id), "DELETE"),
};

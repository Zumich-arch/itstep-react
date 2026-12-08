import axios from "axios";

export interface Note {
  id: string;
  content: string;
  completed: boolean;
}

const api = axios.create({ baseURL: "http://localhost:3000" });

export async function getNotes(signal?: AbortSignal) {
  return (await api.get<Note[]>("/notes", { signal })).data;
}

export async function getNote(id: string, signal?: AbortSignal) {
  return (await api.get<Note>("/notes/" + id, { signal })).data;
}

export async function createNote(content: string) {
  return (await api.post<Note>("/notes", { content, completed: false })).data;
}

export async function updateNote({ id, completed }: Pick<Note, "id" | "completed">) {
  return (await api.patch<Note>("/notes/" + id, { completed })).data;
}

export async function deleteNote(id: string) {
  await api.delete("/notes/" + id);
}

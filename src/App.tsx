import { useRef, useState, type FormEvent } from "react";
import { useMutation, useMutationState, useQuery, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Item, ItemContent, ItemGroup, ItemTitle } from "@/components/ui/item";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "./components/ui/button";
import { Checkbox } from "./components/ui/checkbox";
import { Input } from "./components/ui/input";
import { createNote, deleteNote, getNote, getNotes, updateNote } from "./api/notesApi";

export default function App() {
  const client = useQueryClient();
  const input = useRef<HTMLInputElement>(null);
  const [content, setContent] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const notes = useQuery({
    queryKey: ["notes"],
    queryFn: ({ signal }) => getNotes(signal),
  });
  const details = useQuery({
    queryKey: ["note", selectedId],
    queryFn: ({ signal }) => getNote(selectedId!, signal),
    enabled: selectedId !== null,
  });

  const add = useMutation({
    mutationFn: createNote,
    onSuccess: async () => {
      setContent("");
      await client.invalidateQueries({ queryKey: ["notes"] });
    },
    onError: () => setError("Не вдалося додати нотатку."),
    onSettled: () => requestAnimationFrame(() => input.current?.focus()),
  });
  const toggle = useMutation({
    mutationKey: ["updateNote"],
    mutationFn: updateNote,
    onSuccess: async (note) => {
      client.setQueryData(["note", note.id], note);
      await client.invalidateQueries({ queryKey: ["notes"] });
    },
    onError: () => setError("Не вдалося змінити статус."),
  });
  const remove = useMutation({
    mutationKey: ["deleteNote"],
    mutationFn: deleteNote,
    onSuccess: async (_, id) => {
      setSelectedId((current) => current === id ? null : current);
      await client.invalidateQueries({ queryKey: ["notes"] });
      client.removeQueries({ queryKey: ["note", id] });
    },
    onError: () => setError("Не вдалося видалити нотатку."),
  });

  const editingIds = useMutationState({
    filters: { mutationKey: ["updateNote"], status: "pending" },
    select: (mutation) => (mutation.state.variables as { id: string }).id,
  });
  const deletingIds = useMutationState({
    filters: { mutationKey: ["deleteNote"], status: "pending" },
    select: (mutation) => mutation.state.variables,
  });

  function submit(event: FormEvent) {
    event.preventDefault();
    const text = content.trim();
    if (!text || add.isPending) return;
    setError("");
    add.mutate(text);
  }

  return (
    <main className="mx-auto max-w-xl p-5">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Нотатки</CardTitle>
          <Button variant="outline" disabled={notes.isFetching} onClick={() => notes.refetch()}>
            {notes.isFetching ? "Оновлення…" : "Оновити"}
          </Button>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <form className="flex gap-2" onSubmit={submit}>
            <Input ref={input} aria-label="Нова нотатка" placeholder="Нова нотатка…" value={content} onChange={(event) => setContent(event.target.value)} readOnly={add.isPending} />
            <Button type="submit" disabled={!content.trim() || add.isPending}>
              {add.isPending ? "Додавання…" : "Додати"}
            </Button>
          </form>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          {notes.isPending && <p role="status">Завантаження…</p>}
          {notes.isError && <p role="alert" className="text-sm text-destructive">Помилка завантаження нотаток</p>}
          {notes.data?.length === 0 && <p className="text-muted-foreground">Список порожній</p>}
          <ItemGroup className="gap-2">
            {notes.data?.map((note) => {
              const deleting = deletingIds.includes(note.id);
              const changing = editingIds.includes(note.id);
              return (
                <Item key={note.id} variant="outline" size="sm">
                  <Checkbox aria-label={"Позначити: " + note.content} checked={note.completed} disabled={changing || deleting} onCheckedChange={(completed) => {
                    setError("");
                    toggle.mutate({ id: note.id, completed });
                  }} />
                  <ItemContent>
                    <ItemTitle className={note.completed ? "line-through text-muted-foreground" : ""}>{note.content}</ItemTitle>
                  </ItemContent>
                  <Button variant="outline" size="sm" disabled={deleting} onClick={() => setSelectedId(note.id)}>Деталі</Button>
                  <Button variant="destructive" size="sm" disabled={deleting || changing} onClick={() => {
                    setError("");
                    remove.mutate(note.id);
                  }}>{deleting ? "Видалення…" : "Видалити"}</Button>
                </Item>
              );
            })}
          </ItemGroup>
        </CardContent>
      </Card>

      <Dialog open={selectedId !== null} onOpenChange={(open) => { if (!open) setSelectedId(null); }}>
        <DialogContent>
          <DialogTitle>Деталі нотатки</DialogTitle>
          <DialogDescription>Текст та стан вибраної нотатки</DialogDescription>
          {details.isPending && <p role="status">Завантаження…</p>}
          {details.isError && <p role="alert">Не вдалося завантажити нотатку</p>}
          {details.data && (
            <div>
              <p className="break-words">{details.data.content}</p>
              <p>{details.data.completed ? "Виконано" : "У процесі"}</p>
              <p className="text-muted-foreground">ID: {details.data.id}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}

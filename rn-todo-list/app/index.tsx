import { useCallback, useEffect, useRef, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { Header } from "../components/Header";
import { TodoForm } from "../components/TodoForm";
import { TodoList } from "../components/TodoList";
import { api } from "../services/api";
import type { Todo } from "../types";

export default function TodoScreen() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const locked = useRef(false);

  const run = useCallback(async (action: () => Promise<void>, displayLoading = false) => {
    if (locked.current) return false;
    locked.current = true;
    setBusy(true);
    setLoading(displayLoading);
    setError("");
    try {
      await action();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Помилка з’єднання");
      return false;
    } finally {
      locked.current = false;
      setLoading(false);
      setBusy(false);
    }
  }, []);

  const refresh = useCallback(() => run(async () => setTodos(await api.list()), true), [run]);
  useEffect(() => { void refresh(); }, [refresh]);

  return (
    <View style={styles.screen}>
      <Header active={todos.filter((todo) => !todo.completed).length} />
      <TodoForm busy={busy} add={(text) => run(async () => {
        const todo = await api.add(text);
        setTodos((current) => [todo, ...current]);
      })} />
      {error !== "" && <View style={styles.error}>
        <Text accessibilityRole="alert">{error}</Text><Button title="Повторити завантаження" onPress={() => void refresh()} />
      </View>}
      <TodoList todos={todos} busy={busy} refreshing={loading} refresh={() => void refresh()}
        update={(id, patch) => run(async () => {
          const updated = await api.update(id, patch);
          setTodos((current) => current.map((todo) => todo.id === id ? updated : todo));
        })}
        remove={(id) => void run(async () => {
          await api.remove(id);
          setTodos((current) => current.filter((todo) => todo.id !== id));
        })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#eef4ef", flex: 1, padding: 20 },
  error: { padding: 12, gap: 8, backgroundColor: "#ffe1e1", borderRadius: 10, marginTop: 12 },
});

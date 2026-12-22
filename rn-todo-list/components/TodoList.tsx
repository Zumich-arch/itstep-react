import { FlatList, StyleSheet, Text, View } from "react-native";
import type { ComponentProps } from "react";
import type { Todo } from "../types";
import { TodoItem } from "./TodoItem";

interface Props {
  todos: Todo[];
  busy: boolean;
  refresh: () => void;
  refreshing: boolean;
  update: (id: string, patch: Parameters<ComponentProps<typeof TodoItem>["update"]>[0]) => Promise<boolean>;
  remove: (id: string) => void;
}

export function TodoList({ todos, busy, refresh, refreshing, update, remove }: Props) {
  return <FlatList data={todos} keyExtractor={(item) => item.id}
    style={styles.list} keyboardShouldPersistTaps="handled" onRefresh={refresh} refreshing={refreshing}
    ItemSeparatorComponent={() => <View style={styles.separator} />}
    ListEmptyComponent={<Text style={styles.empty}>{refreshing ? "Завантаження…" : "Список порожній."}</Text>}
    renderItem={({ item }) => <TodoItem todo={item} busy={busy} update={(patch) => update(item.id, patch)} remove={() => remove(item.id)} />}
  />;
}

const styles = StyleSheet.create({ list: { marginTop: 16 }, separator: { height: 8 }, empty: { padding: 14, color: "#47665c" } });

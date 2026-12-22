import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import type { Todo } from "../types";

interface Props {
  todo: Todo;
  busy: boolean;
  update: (patch: Partial<Pick<Todo, "text" | "completed">>) => Promise<boolean>;
  remove: () => void;
}

export function TodoItem({ todo, busy, update, remove }: Props) {
  const [draft, setDraft] = useState<string | null>(null);

  async function save() {
    if (draft?.trim() && await update({ text: draft.trim() })) setDraft(null);
  }

  return (
    <View style={styles.row}>
      <Pressable accessibilityRole="checkbox" accessibilityLabel={todo.text} accessibilityState={{ checked: todo.completed }} aria-checked={todo.completed}
        disabled={busy} onPress={() => void update({ completed: !todo.completed })}>
        <Ionicons name={todo.completed ? "checkmark-circle" : "ellipse-outline"} size={26} color="#20604e" />
      </Pressable>
      {draft === null ? (
        <>
          <Text style={[styles.text, todo.completed && styles.completed]}>{todo.text}</Text>
          <Pressable disabled={busy} onPress={() => setDraft(todo.text)} accessibilityRole="button" accessibilityLabel="Редагувати">
            <Ionicons name="pencil-outline" size={23} color="#20604e" />
          </Pressable>
          <Pressable disabled={busy} onPress={remove} accessibilityRole="button" accessibilityLabel="Видалити">
            <Ionicons name="trash-outline" size={23} color="#a42d38" />
          </Pressable>
        </>
      ) : (
        <>
          <TextInput style={styles.text} autoFocus accessibilityLabel="Текст завдання" value={draft} maxLength={300} onChangeText={setDraft} onSubmitEditing={save} />
          <Pressable disabled={busy || !draft.trim()} onPress={save}><Text>Зберегти</Text></Pressable>
          <Pressable disabled={busy} onPress={() => setDraft(null)}><Text>Скасувати</Text></Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 12, backgroundColor: "white" },
  text: { flex: 1, color: "#16312a", fontSize: 16 },
  completed: { textDecorationLine: "line-through", color: "#597269" },
});

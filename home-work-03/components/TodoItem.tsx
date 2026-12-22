import { useRef, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useTodos } from "../context/TodoContext";
import type { Todo } from "../types";
import { styles } from "./Layout";

export function TodoItem({ todo }: { todo: Todo }) {
  const { colors } = useTheme();
  const { toggle, update, remove } = useTodos();
  const [draft, setDraft] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const locked = useRef(false);

  async function run(action: () => Promise<boolean>) {
    if (locked.current) return;
    locked.current = true;
    setBusy(true);
    try {
      await action();
    } finally {
      setBusy(false);
      locked.current = false;
    }
  }

  function save() {
    if (!draft?.trim()) return;
    void run(async () => {
      const saved = await update(todo.id, draft.trim());
      if (saved) setDraft(null);
      return saved;
    });
  }

  function toggleItem() {
    void run(() => toggle(todo.id));
  }

  return <View style={[styles.panel, styles.row, { backgroundColor: colors.surface, borderColor: colors.border }]}>
    <Pressable accessibilityRole="checkbox" accessibilityLabel={todo.text} accessibilityState={{ checked: todo.completed }} aria-checked={todo.completed}
      hitSlop={8} disabled={busy} onPress={toggleItem}>
      <Ionicons name={todo.completed ? "checkmark-circle" : "ellipse-outline"} size={25} color={colors.success} />
    </Pressable>
    {draft === null ? <>
      <Text style={[item.text, { color: colors.text }, todo.completed && item.completed]}>{todo.text}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel="Редагувати" hitSlop={6} disabled={busy} onPress={() => setDraft(todo.text)}>
        <Ionicons name="pencil-outline" size={22} color={colors.primary} />
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Видалити" hitSlop={6} disabled={busy} onPress={() => void run(() => remove(todo.id))}>
        <Ionicons name="trash-outline" size={22} color={colors.danger} />
      </Pressable>
    </> : <>
      <TextInput autoFocus accessibilityLabel="Текст завдання" value={draft} maxLength={300} onChangeText={setDraft}
        onSubmitEditing={save} editable={!busy} style={[item.text, { color: colors.text }]} />
      <Pressable accessibilityRole="button" accessibilityLabel="Зберегти" disabled={busy || !draft.trim()} onPress={save}>
        <Ionicons name="checkmark" size={24} color={colors.primary} />
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Скасувати" disabled={busy} onPress={() => setDraft(null)}>
        <Ionicons name="close" size={24} color={colors.danger} />
      </Pressable>
    </>}
  </View>;
}

const item = StyleSheet.create({
  text: { flex: 1, fontSize: 16, lineHeight: 22 },
  completed: { textDecorationLine: "line-through" },
});

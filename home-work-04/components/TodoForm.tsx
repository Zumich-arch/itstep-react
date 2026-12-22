import { useRef, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useTodos } from "../context/TodoContext";
import { styles } from "./Layout";

export function TodoForm() {
  const { colors, isDark } = useTheme();
  const { add } = useTodos();
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const submitting = useRef(false);

  async function submit() {
    if (!text.trim() || submitting.current) return;
    submitting.current = true;
    setPending(true);
    try {
      if (await add(text.trim())) setText("");
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  return <View style={styles.row}>
    <TextInput accessibilityLabel="Нове завдання" placeholder="Нове завдання"
      placeholderTextColor={colors.textMuted} editable={!pending} value={text} onChangeText={setText}
      maxLength={300} onSubmitEditing={submit} returnKeyType="done"
      style={[form.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]} />
    <Pressable accessibilityRole="button" accessibilityLabel="Додати" disabled={pending || !text.trim()} onPress={submit}
      style={[styles.button, styles.row, { backgroundColor: colors.primary, opacity: text.trim() && !pending ? 1 : 0.6 }]}>
      <Text style={[styles.buttonText, { color: isDark ? "#13241e" : "white" }]}>＋ Додати</Text>
    </Pressable>
  </View>;
}

const form = StyleSheet.create({
  input: { flex: 1, fontSize: 16, minHeight: 46, paddingHorizontal: 12, borderWidth: 1, borderRadius: 10 },
});

import { useState } from "react";
import { Button, StyleSheet, TextInput, View } from "react-native";

export function TodoForm({ add, busy }: { add: (text: string) => Promise<boolean>; busy: boolean }) {
  const [text, setText] = useState("");

  async function submit() {
    if (text.trim() && !busy && await add(text.trim())) setText("");
  }

  return (
    <View style={styles.row}>
      <TextInput style={styles.input} accessibilityLabel="Нове завдання" placeholder="Нове завдання"
        value={text} onChangeText={setText} onSubmitEditing={submit} editable={!busy} />
      <Button title="Додати" disabled={busy || !text.trim()} onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  input: { flex: 1, padding: 12, borderRadius: 9, borderWidth: 1, borderColor: "#cbd6df", backgroundColor: "#fff" },
});

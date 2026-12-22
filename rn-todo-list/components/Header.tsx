import { StyleSheet, Text, View } from "react-native";

export function Header({ active }: { active: number }) {
  return <View style={styles.header}>
    <Text style={styles.title} accessibilityRole="header">Список справ</Text>
    <Text style={styles.subtitle}>Активні завдання · {active}</Text>
  </View>;
}

const styles = StyleSheet.create({
  header: { gap: 6, marginBottom: 14 },
  title: { color: "#16312a", fontSize: 32, fontWeight: "800" },
  subtitle: { color: "#47665c", fontSize: 16 },
});

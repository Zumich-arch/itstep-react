import { Text, View } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { styles } from "./Layout";

export function Header({ active }: { active: number }) {
  const { colors } = useTheme();
  return <View>
    <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Мої завдання</Text>
    <Text style={[styles.subtitle, { color: colors.textMuted }]}>Активні завдання · {active}</Text>
  </View>;
}

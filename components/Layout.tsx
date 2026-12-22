import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { ReactNode } from "react";
import { useTheme } from "../context/ThemeContext";

export function Screen({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { colors } = useTheme();
  return <SafeAreaView edges={["top", "left", "right"]} style={[styles.screen, { backgroundColor: colors.bg }]}>
    <View style={[styles.content, style]}>{children}</View>
  </SafeAreaView>;
}
export const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flex: 1, alignSelf: "center", width: "100%", maxWidth: 720, padding: 20, gap: 14 },
  title: { fontSize: 32, fontWeight: "800", letterSpacing: -0.6 },
  subtitle: { fontSize: 15, lineHeight: 22 },
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  panel: { padding: 16, borderRadius: 16, borderWidth: 1, gap: 9 },
  button: { paddingHorizontal: 14, paddingVertical: 12, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  buttonText: { fontSize: 14, fontWeight: "700" },
});

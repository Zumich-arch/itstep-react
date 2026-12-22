import { StyleSheet } from "react-native";

export const colors = { background: "#f3f0e9", ink: "#213832", muted: "#47665c", accent: "#28604d", surface: "#fffdf8", border: "#d9e2d7" };

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  center: { flexGrow: 1, justifyContent: "center", padding: 24 },
  content: { padding: 24, gap: 14, width: "100%", maxWidth: 610, alignSelf: "center" },
  card: { width: "100%", maxWidth: 500, alignSelf: "center", backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 24, padding: 24, gap: 14 },
  tile: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 16, gap: 5 },
  avatar: { borderRadius: 42, width: 84, height: 84, backgroundColor: colors.accent, alignItems: "center", justifyContent: "center" },
  initials: { color: "white", fontSize: 31, fontWeight: "700" },
  title: { color: colors.ink, fontSize: 34, fontWeight: "800" },
  section: { color: colors.ink, fontSize: 19, fontWeight: "700" },
  subtitle: { color: colors.accent, fontSize: 18, fontWeight: "600" },
  body: { color: colors.muted, fontSize: 16, lineHeight: 24 },
  button: { backgroundColor: colors.accent, borderRadius: 12, padding: 14, alignItems: "center" },
  buttonText: { color: "white", fontSize: 16, fontWeight: "700" },
});

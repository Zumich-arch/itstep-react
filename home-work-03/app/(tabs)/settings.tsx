import Constants from "expo-constants";
import { Ionicons } from "@expo/vector-icons";
import { Alert, Platform, Pressable, ScrollView, Switch, Text, View } from "react-native";
import { Screen, styles } from "../../components/Layout";
import { useTheme } from "../../context/ThemeContext";
import { useTodos } from "../../context/TodoContext";

export default function Settings() {
  const { colors, isDark, toggleTheme } = useTheme();
  const { clear, stats, loading, error } = useTodos();

  function confirmClear(completedOnly: boolean) {
    const message = completedOnly ? "Видалити виконані завдання?" : "Видалити всі завдання?";
    if (Platform.OS === "web") {
      if (window.confirm(message)) void clear(completedOnly);
      return;
    }
    Alert.alert(message, "Цю дію неможливо скасувати.", [
      { text: "Скасувати", style: "cancel" },
      { text: "Видалити", style: "destructive", onPress: () => void clear(completedOnly) },
    ]);
  }

  const panel = [styles.panel, { backgroundColor: colors.surface, borderColor: colors.border }];

  return (
    <Screen>
      <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Налаштування</Text>
      <ScrollView contentContainerStyle={{ gap: 12 }}>
        <View style={[panel, styles.row]}>
          <Ionicons name={isDark ? "moon-outline" : "sunny-outline"} color={colors.primary} size={23} />
          <Text style={{ flex: 1, color: colors.text }}>{isDark ? "Темна тема" : "Світла тема"}</Text>
          <Switch accessibilityLabel="Темна тема" value={isDark} onValueChange={toggleTheme} />
        </View>
        <View style={panel}>
          <Text style={[styles.subtitle, { color: colors.text }]}>Керування списком</Text>
          <Pressable accessibilityRole="button" disabled={loading || stats.completed === 0} onPress={() => confirmClear(true)}
            style={[styles.button, { backgroundColor: colors.bg, opacity: stats.completed ? 1 : 0.5 }]}>
            <Text style={[styles.buttonText, { color: colors.danger }]}>Очистити виконані завдання</Text>
          </Pressable>
          <Pressable accessibilityRole="button" disabled={loading || stats.total === 0} onPress={() => confirmClear(false)}
            style={[styles.button, { backgroundColor: colors.bg, opacity: stats.total ? 1 : 0.5 }]}>
            <Text style={[styles.buttonText, { color: colors.danger }]}>Видалити всі завдання</Text>
          </Pressable>
          {error !== "" && <Text accessibilityRole="alert" style={{ color: colors.danger }}>{error}</Text>}
        </View>
        <View style={panel}><Text style={{ color: colors.textMuted }}>Мої завдання · {Constants.expoConfig?.version}</Text></View>
      </ScrollView>
    </Screen>
  );
}

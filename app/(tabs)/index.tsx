import { ActivityIndicator, Text } from "react-native";
import { Screen } from "../../components/Layout";
import { Header } from "../../components/Header";
import { TodoForm } from "../../components/TodoForm";
import { TodoList } from "../../components/TodoList";
import { useTheme } from "../../context/ThemeContext";
import { useTodos } from "../../context/TodoContext";

export default function Todos() {
  const { colors } = useTheme();
  const { loading, error, demo, stats } = useTodos();

  return (
    <Screen>
      <Header active={stats.active} />
      {demo && <Text style={{ color: colors.textMuted }}>Демо · Convex не підключено</Text>}
      {error !== "" && <Text accessibilityRole="alert" style={{ color: colors.danger }}>{error}</Text>}
      {loading ? <ActivityIndicator accessibilityLabel="Завантаження завдань" color={colors.primary} /> : <><TodoForm /><TodoList /></>}
    </Screen>
  );
}

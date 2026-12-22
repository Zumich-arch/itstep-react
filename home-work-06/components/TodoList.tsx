import { FlatList, Text, View } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useTodos } from "../context/TodoContext";
import { TodoItem } from "./TodoItem";

export function TodoList() {
  const { todos } = useTodos();
  const { colors } = useTheme();
  return (
    <FlatList data={todos} keyExtractor={(todo) => todo.id} keyboardShouldPersistTaps="handled"
      ItemSeparatorComponent={() => <View style={{ height: 9 }} />}
      ListEmptyComponent={<Text style={{ color: colors.textMuted, padding: 12 }}>Список порожній. Додайте завдання.</Text>}
      renderItem={({ item }) => <TodoItem todo={item} />}
    />
  );
}

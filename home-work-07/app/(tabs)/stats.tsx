import { useEffect } from "react";
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import { Screen, styles } from "../../components/Layout";
import { useTheme } from "../../context/ThemeContext";
import { useTodos } from "../../context/TodoContext";

const cards = [
  { key: "total", name: "Усього", icon: "list-outline" },
  { key: "active", name: "Активні", icon: "time-outline" },
  { key: "completed", name: "Виконані", icon: "checkmark-done-outline" },
  { key: "percentage", name: "Прогрес", icon: "trending-up-outline" },
] as const;

export default function Statistics() {
  const { colors } = useTheme();
  const { stats, loading } = useTodos();

  const progress = useSharedValue(0);
  const width = useAnimatedStyle(() => ({ width: `${progress.value}%` as const }));
  useEffect(() => {
    if (!loading) progress.value = withTiming(stats.percentage, { duration: 650 });
  }, [loading, progress, stats.percentage]);

  return (
    <Screen>
      <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Статистика</Text>
      {loading ? <ActivityIndicator color={colors.primary} /> : (
        <ScrollView contentContainerStyle={statsStyles.content}>
          <View style={statsStyles.grid}>
            {cards.map((card, index) => (
              <Animated.View entering={FadeInDown.duration(340).delay(index * 110)} key={card.key} style={[styles.panel, statsStyles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Ionicons name={card.icon} size={24} color={colors.primary} />
                <Text style={{ color: colors.textMuted }}>{card.name}</Text>
                <Text style={[statsStyles.number, { color: colors.text }]}>{stats[card.key]}{card.key === "percentage" ? "%" : ""}</Text>
              </Animated.View>
            ))}
          </View>
          <View style={[styles.panel, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={{ color: colors.text }}>Прогрес виконання · {stats.percentage}%</Text>
            <View style={[statsStyles.track, { backgroundColor: colors.border }]} accessibilityRole="progressbar"
              accessibilityValue={{ min: 0, max: 100, now: stats.percentage }}>
              <Animated.View style={[{ height: 12, backgroundColor: colors.success }, width]} />
            </View>
          </View>
        </ScrollView>
      )}
    </Screen>
  );
}

const statsStyles = StyleSheet.create({
  content: { gap: 18 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  card: { flexGrow: 1, flexBasis: "46%" },
  number: { fontSize: 28, fontWeight: "800" },
  track: { height: 12, borderRadius: 10, overflow: "hidden" },
});

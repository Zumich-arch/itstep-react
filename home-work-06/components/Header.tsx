import { useEffect, useRef } from "react";
import { Animated, Text } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { styles } from "./Layout";


export function Header({ active }: { active: number }) {
  const { colors } = useTheme();
  const opacity = useRef(new Animated.Value(0)).current;
  const offset = useRef(new Animated.Value(12)).current;
  const counter = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const entrance = Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 420, useNativeDriver: true }),
      Animated.timing(offset, { toValue: 0, duration: 420, useNativeDriver: true }),
    ]);
    entrance.start();
    return () => entrance.stop();
  }, [opacity, offset]);

  useEffect(() => {
    const pulse = Animated.sequence([
      Animated.timing(counter, { toValue: 1.08, duration: 130, useNativeDriver: true }),
      Animated.spring(counter, { toValue: 1, useNativeDriver: true }),
    ]);
    pulse.start();
    return () => pulse.stop();
  }, [active, counter]);

  return <Animated.View style={{ opacity, transform: [{ translateY: offset }], gap: 4 }}>
    <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Мої завдання</Text>
    <Animated.View style={{ alignSelf: "flex-start", transform: [{ scale: counter }] }}>
      <Text style={[styles.subtitle, { color: colors.textMuted }]}>Активні завдання · {active}</Text>
    </Animated.View>
  </Animated.View>;
}

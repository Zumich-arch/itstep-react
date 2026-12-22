import { useEffect, useRef } from "react";
import { Animated, Text } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { styles } from "./Layout";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Reanimated, { runOnJS, useAnimatedStyle, useSharedValue, withSequence, withSpring } from "react-native-reanimated";

export function Header({ active }: { active: number }) {
  const { colors, toggleTheme } = useTheme();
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

  const scale = useSharedValue(1);
  const responseStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const tap = Gesture.Tap().numberOfTaps(2).onEnd((_event, success) => {
    if (success) {
      scale.value = withSequence(withSpring(0.95), withSpring(1));
      runOnJS(toggleTheme)();
    }
  });
  const title = (
    <GestureDetector gesture={tap}>
      <Reanimated.View style={responseStyle}>
        <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Мої завдання</Text>
      </Reanimated.View>
    </GestureDetector>
  );
  return <Animated.View style={{ opacity, transform: [{ translateY: offset }], gap: 4 }}>
    {title}
    <Animated.View style={{ alignSelf: "flex-start", transform: [{ scale: counter }] }}>
      <Text style={[styles.subtitle, { color: colors.textMuted }]}>Активні завдання · {active}</Text>
    </Animated.View>
  </Animated.View>;
}

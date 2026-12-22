import { useRef, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useTodos } from "../context/TodoContext";
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import { styles } from "./Layout";

export function TodoForm() {
  const { colors, isDark } = useTheme();
  const { add } = useTodos();
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const submitting = useRef(false);

  const scale = useSharedValue(1);
  const turns = useSharedValue(0);
  const scaleStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: interpolate(turns.value, [0, 1], [0, 360]) + "deg" }],
  }));

  async function submit() {
    if (!text.trim() || submitting.current) return;
    turns.value = 0;
    turns.value = withTiming(1, { duration: 340 });
    submitting.current = true;
    setPending(true);
    try {
      if (await add(text.trim())) setText("");
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  return <View style={styles.row}>
    <TextInput accessibilityLabel="Нове завдання" placeholder="Нове завдання"
      placeholderTextColor={colors.textMuted} editable={!pending} value={text} onChangeText={setText}
      maxLength={300} onSubmitEditing={submit} returnKeyType="done"
      style={[form.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]} />
    <Animated.View style={scaleStyle}>
    <Pressable onPressIn={() => { scale.value = withSpring(0.92); }}
      onPressOut={() => { scale.value = withSpring(1); }} accessibilityRole="button" accessibilityLabel="Додати" disabled={pending || !text.trim()} onPress={submit}
      style={[styles.button, styles.row, { backgroundColor: colors.primary, opacity: text.trim() && !pending ? 1 : 0.6 }]}>
      <Animated.Text style={[styles.buttonText, { color: isDark ? "#13241e" : "white" }, iconStyle]}>＋</Animated.Text>
      <Text style={[styles.buttonText, { color: isDark ? "#13241e" : "white" }]}>Додати</Text>
    </Pressable>
    </Animated.View>
  </View>;
}

const form = StyleSheet.create({
  input: { flex: 1, fontSize: 16, minHeight: 46, paddingHorizontal: 12, borderWidth: 1, borderRadius: 10 },
});

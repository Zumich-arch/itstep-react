import { useEffect, useRef, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, TextInput, Text, View } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useTodos } from "../context/TodoContext";
import type { Todo } from "../types";
import Animated, { FadeInDown, LinearTransition, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming, clamp, runOnJS } from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { styles } from "./Layout";

export function TodoItem({ todo }: { todo: Todo }) {
  const { colors } = useTheme();
  const { toggle, update, remove } = useTodos();
  const [draft, setDraft] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const locked = useRef(false);

  async function run(action: () => Promise<boolean>) {
    if (locked.current) return;
    locked.current = true;
    setBusy(true);
    try {
      await action();
    } finally {
      setBusy(false);
      locked.current = false;
    }
  }

  function save() {
    if (!draft?.trim()) return;
    void run(async () => {
      const saved = await update(todo.id, draft.trim());
      if (saved) setDraft(null);
      return saved;
    });
  }

  const bounce = useSharedValue(1);
  const opacity = useSharedValue(todo.completed ? 0.58 : 1);
  const animatedCheckbox = useAnimatedStyle(() => ({ transform: [{ scale: bounce.value }] }));
  const animatedText = useAnimatedStyle(() => ({ opacity: opacity.value }));

  useEffect(() => {
    opacity.value = withTiming(todo.completed ? 0.58 : 1, { duration: 230 });
  }, [opacity, todo.completed]);

  function toggleItem() {
    bounce.value = withSequence(withSpring(1.3), withSpring(1));
    void run(() => toggle(todo.id));
  }

  const actionWidth = 88;
  const shift = useSharedValue(0);
  const initialShift = useSharedValue(0);
  const opened = useSharedValue(false);
  const slideStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shift.value }] }));
  const pan = Gesture.Pan().enabled(draft === null).activeOffsetX([-10, 10]).failOffsetY([-10, 10])
    .onStart(() => { initialShift.value = shift.value; })
    .onUpdate(({ translationX }) => { shift.value = clamp(initialShift.value + translationX, -actionWidth, 0); })
    .onEnd(({ velocityX }) => {
      opened.value = velocityX < -450 || (velocityX <= 450 && shift.value < -actionWidth / 2);
    })
    .onFinalize(() => { shift.value = withSpring(opened.value ? -actionWidth : 0, { overshootClamping: true }); });
  const doubleTap = Gesture.Tap().enabled(draft === null).numberOfTaps(2).onEnd((_event, success) => {
    if (success) runOnJS(toggleItem)();
  });
  const singleTap = Gesture.Tap().enabled(draft === null).onEnd((_event, success) => {
    if (success && opened.value) {
      opened.value = false;
      shift.value = withSpring(0);
    }
  });
  const gestures = Gesture.Race(pan, Gesture.Exclusive(doubleTap, singleTap));

  const content = <Animated.View style={[styles.panel, styles.row, { backgroundColor: colors.surface, borderColor: colors.border }, slideStyle]}>
    <Pressable accessibilityRole="checkbox" accessibilityLabel={todo.text} accessibilityState={{ checked: todo.completed }} aria-checked={todo.completed}
      hitSlop={8} disabled={busy} onPress={toggleItem}>
      <Animated.View style={animatedCheckbox}>
        <Ionicons name={todo.completed ? "checkmark-circle" : "ellipse-outline"} size={25} color={colors.success} />
      </Animated.View>
    </Pressable>
    {draft === null ? <>
      <Animated.Text style={[item.text, { color: colors.text }, todo.completed && item.completed, animatedText]}>{todo.text}</Animated.Text>
      <Pressable accessibilityRole="button" accessibilityLabel="Редагувати" hitSlop={6} disabled={busy} onPress={() => { setDraft(todo.text); opened.value = false; shift.value = withSpring(0); }}>
        <Ionicons name="pencil-outline" size={22} color={colors.primary} />
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Видалити" hitSlop={6} disabled={busy} onPress={() => void run(() => remove(todo.id))}>
        <Ionicons name="trash-outline" size={22} color={colors.danger} />
      </Pressable>
    </> : <>
      <TextInput autoFocus accessibilityLabel="Текст завдання" value={draft} maxLength={300} onChangeText={setDraft}
        onSubmitEditing={save} editable={!busy} style={[item.text, { color: colors.text }]} />
      <Pressable accessibilityRole="button" accessibilityLabel="Зберегти" disabled={busy || !draft.trim()} onPress={save}>
        <Ionicons name="checkmark" size={24} color={colors.primary} />
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Скасувати" disabled={busy} onPress={() => setDraft(null)}>
        <Ionicons name="close" size={24} color={colors.danger} />
      </Pressable>
    </>}
  </Animated.View>;
  return <Animated.View entering={FadeInDown.duration(260)} layout={LinearTransition.springify()}>
    <View style={[item.swipe, { backgroundColor: colors.danger, width: actionWidth }]}>
      <Pressable accessibilityRole="button" accessibilityLabel="Видалити свайпом" disabled={busy} onPress={() => void run(() => remove(todo.id))} style={item.action}>
        <Ionicons name="trash-outline" size={22} color={colors.surface} />
        <Text style={{ color: colors.surface, fontWeight: "700" }}>Видалити</Text>
      </Pressable>
    </View>
    <GestureDetector gesture={gestures}>{content}</GestureDetector>
  </Animated.View>;
}

const item = StyleSheet.create({
  text: { flex: 1, fontSize: 16, lineHeight: 22 },
  swipe: { position: "absolute", top: 0, bottom: 0, right: 0, borderRadius: 16, overflow: "hidden" },
  action: { flex: 1, alignItems: "center", justifyContent: "center", gap: 2 },
  completed: { textDecorationLine: "line-through" },
});

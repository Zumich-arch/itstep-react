import { useState } from "react";
import { Alert, Platform, Text } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useTheme } from "../context/ThemeContext";
import { useTodos } from "../context/TodoContext";
import { styles } from "./Layout";

const duration = 1200;

export function HoldToClear() {
  const { colors } = useTheme();
  const { clear, stats, loading } = useTodos();
  const [clearing, setClearing] = useState(false);
  const progress = useSharedValue(0);
  const fill = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` as const }));
  const disabled = loading || !stats.total || clearing;

  async function erase() {
    setClearing(true);
    try {
      await clear(false);
    } finally {
      setClearing(false);
    }
  }

  function accessibleClear() {
    const question = "Видалити всі завдання?";
    if (Platform.OS === "web") {
      if (window.confirm(question)) void erase();
    } else {
      Alert.alert(question, "", [
        { text: "Скасувати", style: "cancel" },
        { text: "Видалити", style: "destructive", onPress: () => void erase() },
      ]);
    }
  }

  const hold = Gesture.LongPress().enabled(!disabled).minDuration(duration).maxDistance(12)
    .onBegin(() => { progress.value = withTiming(1, { duration }); })
    .onStart(() => { runOnJS(erase)(); })
    .onFinalize(() => { progress.value = withTiming(0, { duration: 150 }); });

  return (
    <GestureDetector gesture={hold}>
      <Animated.View accessibilityRole="button" accessibilityLabel="Утримуйте, щоб видалити всі завдання"
        accessible focusable={!disabled} accessibilityState={{ disabled, busy: clearing }}
        accessibilityActions={[{ name: "activate", label: "Видалити всі завдання" }]}
        onAccessibilityAction={(event) => {
          if (!disabled && event.nativeEvent.actionName === "activate") accessibleClear();
        }}
        style={[styles.button, { overflow: "hidden", backgroundColor: colors.bg, opacity: disabled ? 0.5 : 1 }]}>
        <Animated.View pointerEvents="none"
          style={[{ position: "absolute", left: 0, top: 0, bottom: 0, backgroundColor: colors.danger, opacity: 0.22 }, fill]} />
        <Text style={[styles.buttonText, { color: colors.danger }]}>Утримуйте 1,2 с, щоб видалити всі</Text>
      </Animated.View>
    </GestureDetector>
  );
}

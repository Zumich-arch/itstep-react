import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ThemeProvider, useTheme } from "../context/ThemeContext";
import { TodoProvider } from "../context/TodoProvider";


function Routes() {
  const { isDark, colors } = useTheme();
  return <>
    <StatusBar style={isDark ? "light" : "dark"} />
    <Stack screenOptions={{ contentStyle: { backgroundColor: colors.bg } }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  </>;
}

export default function Layout() {
  return (

    <SafeAreaProvider>
      <ThemeProvider><TodoProvider><Routes /></TodoProvider></ThemeProvider>
    </SafeAreaProvider>

  );
}

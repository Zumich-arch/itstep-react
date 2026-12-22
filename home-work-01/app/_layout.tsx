import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { colors } from "../styles";

export default function Layout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerStyle: { backgroundColor: colors.surface }, headerTintColor: colors.ink }}>
        <Stack.Screen name="index" options={{ title: "Мій профіль" }} />
        <Stack.Screen name="city" options={{ title: "Моє місто" }} />
        <Stack.Screen name="about" options={{ title: "Про мене" }} />
      </Stack>
    </>
  );
}

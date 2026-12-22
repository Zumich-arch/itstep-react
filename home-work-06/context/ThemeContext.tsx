import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const light = {
  bg: "#eef3ee", surface: "#ffffff", text: "#162e27", textMuted: "#4f665d",
  border: "#cedbd2", primary: "#276b53", success: "#267454", danger: "#a1263d",
};
const dark: typeof light = {
  bg: "#13241e", surface: "#1b3027", text: "#f0f8f2", textMuted: "#b6ccc0",
  border: "#3c584a", primary: "#8ed5ad", success: "#86d8a8", danger: "#ffa5b2",
};
const storageKey = "@todo_theme_mode";

interface ThemeValue {
  colors: typeof light;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setDark] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(storageKey)
      .then((value) => setDark(value === "dark"))
      .catch(console.error)
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) void AsyncStorage.setItem(storageKey, isDark ? "dark" : "light").catch(console.error);
  }, [isDark, ready]);

  const theme = { colors: isDark ? dark : light, isDark, toggleTheme: () => setDark((prev) => !prev) };
  return <ThemeContext.Provider value={theme}>{ready && children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("ThemeProvider is required");
  return context;
}

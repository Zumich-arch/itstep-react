import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Theme = "light" | "dark";
const storageKey = "tictactoe-theme";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

// eslint-disable-next-line react/only-export-components -- Контекст для провайдера і хука.
export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() =>
    localStorage.getItem(storageKey) === "dark" ? "dark" : "light"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(storageKey, theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((previous) => previous === "light" ? "dark" : "light");
  }

  return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>;
}

// eslint-disable-next-line react/only-export-components -- Хук для контексту теми.
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme має використовуватися всередині ThemeProvider");
  return context;
}

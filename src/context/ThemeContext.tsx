"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (mode: Theme) => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// The initial class on <html> is set before first paint by the inline script in layout.tsx,
// so the DOM is the source of truth and React just follows it.
const readTheme = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
};

const applyTheme = (mode: Theme) => {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(mode);
  try {
    localStorage.setItem("theme", mode);
  } catch {
    // storage blocked: the theme still applies for this visit
  }
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore<Theme>(subscribe, readTheme, () => "light");

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      toggleTheme: () => applyTheme(readTheme() === "dark" ? "light" : "dark"),
      setTheme: applyTheme,
    }),
    [theme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeMode() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useThemeMode must be used within ThemeProvider");
  return ctx;
}

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  applyTheme,
  getStoredTheme,
  storeTheme,
  type Theme,
} from "@/lib/theme";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
  loaderTheme: Theme | null;
  completeLoader: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getInitialTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [loaderTheme, setLoaderTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const initial = getStoredTheme() ?? getInitialTheme();
    setTheme(initial);
    applyTheme(initial);
    // Show the active theme's loader once on initial load, unless reduced motion.
    setLoaderTheme(prefersReducedMotion() ? null : initial);
  }, []);

  const completeLoader = useCallback(() => {
    setLoaderTheme(null);
  }, []);

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
    storeTheme(next);
    // Play the target theme's loader; skip when reduced motion is preferred.
    setLoaderTheme(prefersReducedMotion() ? null : next);
  }, [theme]);

  const value = useMemo(
    () => ({ theme, toggleTheme, loaderTheme, completeLoader }),
    [theme, toggleTheme, loaderTheme, completeLoader],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

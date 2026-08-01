import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "rb-theme";
const THEMES = ["paper", "ink"];

function initialTheme() {
  if (typeof window === "undefined") return "paper";
  const attr = document.documentElement.getAttribute("data-theme");
  if (THEMES.includes(attr)) return attr;
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (THEMES.includes(stored)) return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "ink" : "paper";
}

export default function useTheme() {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* private mode — not worth surfacing */
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "paper" ? "ink" : "paper"));
  }, []);

  return { theme, toggleTheme };
}

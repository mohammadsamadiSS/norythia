"use client";

import { useContext } from "react";
import { Moon, Sun } from "lucide-react";
import { ThemeContext } from "./ThemeProvider";

export function ThemeToggle() {
  const context = useContext(ThemeContext);

  if (!context) return null;

  const isDark = context.theme === "dark";

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={context.toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Light theme" : "Dark theme"}
    >
      {isDark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}

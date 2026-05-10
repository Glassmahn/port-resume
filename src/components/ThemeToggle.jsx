"use client";

import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggle, mounted } = useTheme();

  if (!mounted) return <div className="w-[18px] h-[18px]" />;

  return (
    <button
      onClick={toggle}
      className="text-muted/60 hover:text-text transition-colors"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? <FiSun size="16" /> : <FiMoon size="16" />}
    </button>
  );
}

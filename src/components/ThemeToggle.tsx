"use client";

import { useThemeMode } from "@/context/ThemeContext";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ onVideo = false }: { onVideo?: boolean }) {
  const { toggleTheme } = useThemeMode();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className={`theme-toggle ${onVideo ? "on-video" : ""} inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2`}
    >
      {/* Icons switch with CSS so the server render matches the pre-paint theme */}
      <Sun className="icon-sun h-5 w-5" aria-hidden="true" />
      <Moon className="icon-moon h-5 w-5" aria-hidden="true" />
    </button>
  );
}

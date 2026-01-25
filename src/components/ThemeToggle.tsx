"use client";

import { useThemeMode } from "@/context/ThemeContext";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { theme, toggleTheme } = useThemeMode();

  return (
    <div className="pointer-events-none fixed right-6 top-6 z-50 flex">
      <motion.button
        type="button"
        onClick={toggleTheme}
        whileTap={{ scale: 0.95 }}
        className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-4 py-2 text-sm font-semibold text-white shadow-lg backdrop-blur-md"
      >
        {theme === "day" ? (
          <>
            <Sun className="h-4 w-4 text-amber-300" />
            Day View
          </>
        ) : (
          <>
            <Moon className="h-4 w-4 text-cyan-300" />
            Night View
          </>
        )}
      </motion.button>
    </div>
  );
}

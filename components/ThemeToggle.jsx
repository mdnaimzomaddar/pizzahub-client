"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

// Dark/light toggle (#43 optional feature). Reads the real theme from
// next-themes so the icon always reflects the active mode; avoids SSR
// mismatch by only rendering after mount.
export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) {
    return (
      <button
        className="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-orange-100 dark:text-gray-200 dark:hover:bg-gray-800"
        aria-label="Toggle theme"
        disabled
      >
        <FaSun />
      </button>
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-orange-100 dark:text-gray-200 dark:hover:bg-gray-800"
      aria-label="Toggle color theme"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <FaSun /> : <FaMoon />}
    </button>
  );
}

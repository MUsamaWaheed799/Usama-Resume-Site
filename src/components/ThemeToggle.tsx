"use client";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* storage unavailable */ }
  };
  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark theme" title="Switch theme"
      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-card text-fg hover:bg-chip">
      <Sun size={18} className="hidden dark:block" aria-hidden />
      <Moon size={18} className="dark:hidden" aria-hidden />
    </button>
  );
}

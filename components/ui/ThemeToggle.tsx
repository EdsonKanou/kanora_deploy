"use client";

import { Moon, Sun } from "lucide-react";

function toggle() {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try {
    localStorage.setItem("kanora-theme", next);
  } catch {
    // Stockage indisponible : le thème change pour cette visite seulement.
  }
}

export default function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Changer de thème, clair ou sombre"
      className="grid size-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-white/15"
    >
      <Moon size={20} aria-hidden className="dark:hidden" />
      <Sun size={20} aria-hidden className="hidden dark:block" />
    </button>
  );
}

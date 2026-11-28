"use client";

import { useEffect, useState } from "react";
import { IconMoon, IconSun } from "@/components/Icons";

type Theme = "dark" | "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.classList.add("theme-anim");
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "dark" ? "#0b0b0c" : "#f4f1ea");
    window.setTimeout(() => root.classList.remove("theme-anim"), 600);
    setTheme(next);
  }

  const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={label}
      title={label}
      data-theme-state={theme}
    >
      <span className="theme-toggle-icon theme-toggle-sun">
        <IconSun />
      </span>
      <span className="theme-toggle-icon theme-toggle-moon">
        <IconMoon />
      </span>
      <span className="theme-toggle-knob" aria-hidden="true" />
    </button>
  );
}

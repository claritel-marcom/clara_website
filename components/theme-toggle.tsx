"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("clara-theme", next ? "dark" : "light");
    } catch {
      /* storage blocked — the toggle still works for this page view */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="clara-filters-btn"
      aria-pressed={dark}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
    >
      <span className="material-symbols-rounded text-[16px] leading-none">
        {dark ? "light_mode" : "dark_mode"}
      </span>
      {dark ? "Light" : "Dark"}
    </button>
  );
}

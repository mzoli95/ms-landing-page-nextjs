"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import styles from "./NavbarControls.module.css";
import type { Lang } from "@/components/lib/i18n";
import { getDictionary } from "@/components/lib/dictionary";
import { themeCookieName, type Theme } from "@/components/lib/theme.shared";

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.style.colorScheme = theme;
}

function getThemeFromDom(fallback: Theme): Theme {
  if (typeof document === "undefined") {
    return fallback;
  }

  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function ThemeToggle({
  lang,
  initialTheme,
}: {
  lang: Lang;
  initialTheme: Theme;
}) {
  const t = getDictionary(lang);
  const [theme, setTheme] = useState<Theme>(() =>
    getThemeFromDom(initialTheme),
  );

  useEffect(() => {
    const domTheme = getThemeFromDom(initialTheme);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(domTheme);
  }, [initialTheme]);

  function onToggle() {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);
    localStorage.setItem(themeCookieName, nextTheme);
    document.cookie = `${themeCookieName}=${nextTheme}; path=/; max-age=31536000; samesite=lax`;
    setTheme(nextTheme);
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      className={
        styles.control +
        " inline-flex w-11 shrink-0 items-center justify-center transition-colors"
      }
      aria-label={
        theme === "dark"
          ? t.nav.themeToggle.switchToLight
          : t.nav.themeToggle.switchToDark
      }
      title={
        theme === "dark" ? t.nav.themeToggle.light : t.nav.themeToggle.dark
      }
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </button>
  );
}

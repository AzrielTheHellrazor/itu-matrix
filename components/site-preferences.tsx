"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";

export type Lang = "en" | "tr";
export type Theme = "dark" | "light";

interface SitePreferencesContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const SitePreferencesContext = createContext<SitePreferencesContextValue>({
  lang: "en",
  setLang: () => {},
  theme: "dark",
  setTheme: () => {},
  toggleTheme: () => {},
});

const THEME_KEY = "itu-matrix-theme";
const PREF_EVENT = "itu-matrix-pref-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(PREF_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PREF_EVENT, callback);
  };
}

function getThemeSnapshot(): Theme {
  try {
    const val = window.localStorage.getItem(THEME_KEY);
    if (val === "light" || val === "dark") return val;
  } catch {
    // Ignore storage errors
  }
  return "dark";
}

export function SitePreferencesProvider({
  lang,
  children,
}: {
  /** Language from the URL segment (/tr or /en). */
  lang: Lang;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const theme = useSyncExternalStore<Theme>(subscribe, getThemeSnapshot, () => "dark");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(theme);
    root.style.colorScheme = theme;
  }, [theme]);

  // Language lives in the URL so each language has its own indexable page.
  const setLang = (next: Lang) => {
    if (next === lang) return;
    const rest = pathname.replace(/^\/(tr|en)(?=\/|$)/, "");
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    router.push(`/${next}${rest}${hash}`, { scroll: false });
  };

  const setTheme = (next: Theme) => {
    try {
      window.localStorage.setItem(THEME_KEY, next);
      window.dispatchEvent(new Event(PREF_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <SitePreferencesContext.Provider
      value={{ lang, setLang, theme, setTheme, toggleTheme }}
    >
      {children}
    </SitePreferencesContext.Provider>
  );
}

export function useSitePreferences() {
  return useContext(SitePreferencesContext);
}

"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Lenis from "lenis";

export type Theme = "light" | "dark";
export type Locale = "es" | "en";

interface ToastMessage {
  id: number;
  text: string;
}

interface AppContextValue {
  theme: Theme;
  setTheme: (next: Theme) => void;
  toggleTheme: () => void;
  locale: Locale;
  setLocale: (next: Locale) => void;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
  showToast: (text: string) => void;
  toast: ToastMessage | null;
  setScrollLocked: (locked: boolean) => void;
}

const PREF_EVENT = "lsr-pref-change";

function subscribePrefs(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(PREF_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PREF_EVENT, callback);
  };
}

function getThemeSnapshot(): Theme {
  try {
    return window.localStorage.getItem("lsr-theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function getLocaleSnapshot(): Locale {
  try {
    return window.localStorage.getItem("lsr-locale") === "en" ? "en" : "es";
  } catch {
    return "es";
  }
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore<Theme>(
    subscribePrefs,
    getThemeSnapshot,
    () => "light"
  );
  const locale = useSyncExternalStore<Locale>(
    subscribePrefs,
    getLocaleSnapshot,
    () => "es"
  );

  const [commandOpen, setCommandOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [scrollLocked, setScrollLocked] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Sync DOM attributes when theme or locale changes
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Initialize silky Lenis scroll physics (respecting prefers-reduced-motion)
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis and lock body scroll when sheets/command palette are open
  useEffect(() => {
    const locked = scrollLocked || commandOpen;
    if (locked) {
      lenisRef.current?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [scrollLocked, commandOpen]);

  // Global Cmd+K / Ctrl+K shortcut for Spotlight palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    try {
      window.localStorage.setItem("lsr-theme", next);
    } catch {
      // ignore
    }
    window.dispatchEvent(new Event(PREF_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light");
  }, [theme, setTheme]);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem("lsr-locale", next);
    } catch {
      // ignore
    }
    window.dispatchEvent(new Event(PREF_EVENT));
  }, []);

  const showToast = useCallback((text: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), text });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  }, []);

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        locale,
        setLocale,
        commandOpen,
        setCommandOpen,
        showToast,
        toast,
        setScrollLocked,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProviders");
  }
  return ctx;
}

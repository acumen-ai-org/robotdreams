import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { readStored, writeStored } from "../lib/storage";

const LS_THEME = "theme";

export type Theme = "light" | "dark";

interface ThemeValue {
  theme: Theme;
  toggle: () => void;
  setTheme: (next: Theme) => void;
  controlled: boolean;
  root: HTMLElement;
  portalRoot: HTMLElement;
  registerScope: (el: HTMLElement | null) => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);

export interface ThemeProviderProps {
  children: ReactNode;
  target?: HTMLElement | null;
  embedded?: boolean;
  theme?: Theme;
  onThemeChange?: (next: Theme) => void;
  defaultTheme?: Theme;
}

function initialTheme(fallback?: Theme): Theme {
  const stored = readStored(LS_THEME);
  if (stored === "light" || stored === "dark") return stored;
  if (fallback) return fallback;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function stampPage(theme: Theme) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
}

export function ThemeProvider({
  children,
  target,
  embedded: embeddedProp,
  theme: controlledTheme,
  onThemeChange,
  defaultTheme,
}: ThemeProviderProps) {
  const embedded = embeddedProp ?? target !== undefined;
  const controlled = controlledTheme !== undefined;
  const [ownTheme, setOwnTheme] = useState<Theme>(() => initialTheme(defaultTheme));
  const [scope, setScope] = useState<HTMLElement | null>(null);
  const theme = controlledTheme ?? ownTheme;
  const embedTarget = target ?? null;
  const registerScope = useCallback((el: HTMLElement | null) => setScope(el), []);

  useEffect(() => {
    if (embedded) {
      embedTarget?.setAttribute("data-theme", theme);
    } else {
      stampPage(theme);
    }
    if (scope && scope !== embedTarget) scope.setAttribute("data-theme", theme);
  }, [theme, embedded, embedTarget, scope]);

  useEffect(() => {
    if (controlled || defaultTheme || readStored(LS_THEME)) return;
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mq) return;
    const onChange = (e: MediaQueryListEvent) => setOwnTheme(e.matches ? "dark" : "light");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [controlled, defaultTheme]);

  const setTheme = useCallback(
    (next: Theme) => {
      onThemeChange?.(next);
      if (controlled) return;
      writeStored(LS_THEME, next);
      setOwnTheme(next);
    },
    [controlled, onThemeChange],
  );

  const toggle = useCallback(() => setTheme(theme === "dark" ? "light" : "dark"), [setTheme, theme]);

  const root = embedded ? embedTarget : (scope ?? document.documentElement);
  if (!root) return null;
  const portalRoot = scope ?? (embedded ? root : document.body);

  return (
    <ThemeContext.Provider value={{ theme, toggle, setTheme, controlled, root, portalRoot, registerScope }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeValue {
  const v = useContext(ThemeContext);
  if (!v) throw new Error("useTheme outside ThemeProvider");
  return v;
}

export function useThemeRoot(): HTMLElement {
  return useContext(ThemeContext)?.root ?? document.documentElement;
}

export function usePortalRoot(): HTMLElement {
  return useContext(ThemeContext)?.portalRoot ?? document.body;
}

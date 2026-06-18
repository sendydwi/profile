"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { PALETTES, derive, type Palette } from "@/lib/palettes";

type ThemeContextValue = {
  index: number;
  setIndex: (i: number) => void;
  palettes: Palette[];
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

// Holds the selected palette index, applies the derived CSS custom properties
// to :root, and persists the choice. Shared so both the wrapping Stage and the
// in-grid theme tile can read/write the same selection.
export function ThemeProvider({ children }: { children: ReactNode }) {
  // Default to "Dusty blue (dimmed)" for SSR; a random palette is picked on
  // mount (client-only, so server/client markup matches).
  const [index, setIndex] = useState(6);

  // Pick a fresh random palette each load.
  useEffect(() => {
    setIndex(Math.floor(Math.random() * PALETTES.length));
  }, []);

  const pal: Palette = PALETTES[index];

  useEffect(() => {
    const r = document.documentElement.style;
    const tokens = derive(pal);
    Object.entries(tokens).forEach(([k, v]) => r.setProperty(k, v));
  }, [pal, index]);

  return (
    <ThemeContext.Provider value={{ index, setIndex, palettes: PALETTES }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}

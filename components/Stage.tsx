"use client";

import { useEffect, type ReactNode } from "react";
import { ThemeProvider } from "./ThemeProvider";

// Stagger-in animation, ported from the prototype's useStagger hook.
function useStagger() {
  useEffect(() => {
    const root = document.documentElement;
    const tiles = Array.from(document.querySelectorAll<HTMLElement>(".tile"));
    const timers = tiles.map((el, i) =>
      window.setTimeout(() => el.classList.add("in"), 90 + i * 70)
    );
    // Backstop for frozen frames.
    if (document.visibilityState !== "visible") root.classList.add("tile-anim-off");
    const wd = window.setTimeout(() => {
      const first = document.querySelector(".tile");
      if (first && parseFloat(getComputedStyle(first).opacity) < 0.9)
        root.classList.add("tile-anim-off");
    }, 1400);
    return () => {
      timers.forEach((t) => clearTimeout(t));
      clearTimeout(wd);
    };
  }, []);
}

// Wraps the tile grid, provides theme state (via ThemeProvider), and
// runs the stagger-in animation. The theme switcher itself now lives in a tile
// (see ThemeTile) rather than a floating panel.
export function Stage({ children }: { children: ReactNode }) {
  useStagger();

  return (
    <ThemeProvider>
      <div className="stage">
        {children}

        <div className="footline">
          <span>© {new Date().getFullYear()} L Sendy Dwi A</span>
          <span>Tile profile</span>
        </div>
      </div>
    </ThemeProvider>
  );
}

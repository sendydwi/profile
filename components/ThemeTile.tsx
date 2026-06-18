"use client";

import { Icon } from "./Icon";
import { useTheme } from "./ThemeProvider";

// Grid tile that lets the visitor switch the color theme. Replaces the old
// floating panel — the swatches now live in the grid.
export function ThemeTile() {
  const { index, setIndex, palettes } = useTheme();

  return (
    <div className="tile theme">
      <div className="tile__k">
        <Icon name="spark" /> Theme
      </div>
      <div className="theme__swatches" role="radiogroup" aria-label="Color theme">
        {palettes.map((p, i) => (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={i === index}
            aria-label={`Theme ${i + 1}`}
            data-on={i === index ? "1" : "0"}
            className="theme__swatch"
            style={{ background: p[0] }}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}

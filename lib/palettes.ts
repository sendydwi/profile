// Palette data + derived-surface logic, ported from the Bento.html prototype.
// Derived surfaces are computed here (not via chained CSS color-mix) so theme
// switches repaint immediately rather than leaving stale tiles.

export type Palette = [accent: string, ink: string, background: string];

// Calm, soft, low-contrast — muted accents on warm off-white grounds.
// 20 well-spaced hues so no two swatches read as the same color.
// [accent, ink, background]
export const PALETTES: Palette[] = [
  ["#C17B5C", "#3A322B", "#F0E8DA"], // Clay (warm orange)
  ["#C2A266", "#3A352B", "#F4EEDF"], // Wheat (yellow)
  ["#94A082", "#313630", "#ECEEE4"], // Olive (yellow-green)
  ["#8AA07F", "#313630", "#EBEDE3"], // Sage (green)
  ["#7E9E97", "#2C3633", "#E6EDEA"], // Eucalyptus (teal)
  ["#6F8AA0", "#2E353B", "#E7ECEF"], // Slate teal (cyan-blue)
  ["#5F76A0", "#34383F", "#D5D9E0"], // Dusty blue
  ["#8C8FB0", "#2F2F39", "#EAEAF1"], // Periwinkle (blue-violet)
  ["#9C7BA0", "#332E36", "#EEE8F0"], // Lilac (violet)
  ["#B07C9E", "#352E33", "#F0E8EE"], // Mauve (magenta)
  ["#BC7888", "#39302E", "#F3E8E9"], // Rose (pink)
  ["#9A8266", "#3D362E", "#F2EEE5"], // Stone (neutral warm)
  ["#A0937D", "#36322B", "#EFEAE0"], // Taupe (neutral)
  ["#93A9CE", "#E2E7F0", "#2C323F"], // Midnight blue (dark)
  ["#D6A07B", "#ECE3D6", "#2B2420"], // Cocoa (dark warm)
  ["#9FC0A8", "#DEE8E0", "#23291F"], // Forest (dark green)
  ["#C9A0B6", "#E8DEE4", "#2A2226"], // Wine (dark magenta)
  ["#7FB0B8", "#DCEAEC", "#1F2A2C"], // Teal (dark)
  ["#C7B27A", "#ECE6D2", "#272318"], // Olive gold (dark)
  ["#A8AED0", "#DEE0EC", "#24262F"], // Dusk (dark blue)
];

type RGB = [number, number, number];

function hexToRgb(h: string): RGB {
  const s = h.replace("#", "");
  const n =
    s.length === 3
      ? s
          .split("")
          .map((c) => c + c)
          .join("")
      : s;
  return [
    parseInt(n.slice(0, 2), 16),
    parseInt(n.slice(2, 4), 16),
    parseInt(n.slice(4, 6), 16),
  ];
}

const mix = (a: RGB, b: RGB, t: number): RGB =>
  a.map((v, i) => Math.round(v + (b[i] - v) * t)) as RGB;
const css = (a: RGB) => `rgb(${a[0]}, ${a[1]}, ${a[2]})`;

export function derive(pal: Palette): Record<string, string> {
  const ink = hexToRgb(pal[1]);
  const bg = hexToRgb(pal[2]);
  const white: RGB = [255, 255, 255];
  return {
    "--accent": pal[0],
    "--ink": pal[1],
    "--bg": pal[2],
    "--tile": css(mix(bg, white, 0.24)),
    "--tile-2": css(mix(bg, white, 0.42)),
    "--ink-soft": css(mix(ink, bg, 0.22)),
    "--muted": css(mix(ink, bg, 0.5)),
    "--line": `rgba(${ink[0]}, ${ink[1]}, ${ink[2]}, 0.12)`,
  };
}

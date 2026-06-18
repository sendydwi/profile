import type { Metadata } from "next";
import { Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";

// Atkinson Hyperlegible — designed by the Braille Institute for maximum
// legibility (highly distinct letterforms, e.g. no b/d or I/l/1 confusion).
// Used for every role on the page (display, body, and labels) so the whole
// document stays easy to read.
const readable = Atkinson_Hyperlegible({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-readable",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tile — Profile",
  description: "A single-screen warm dashboard profile.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={readable.variable}>
      <body>{children}</body>
    </html>
  );
}

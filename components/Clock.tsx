"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

// Live local-time tile, ported from the Bento.html `Clock` component.
// Renders nothing time-specific until mounted so SSR/CSR markup matches.
export function Clock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hh = now ? now.getHours() : 0;
  const mm = now ? now.getMinutes() : 0;
  const t = now ? `${String(hh % 12 || 12)}:${String(mm).padStart(2, "0")}` : "—:—";
  const ap = hh < 12 ? "AM" : "PM";
  const tz = now ? Intl.DateTimeFormat().resolvedOptions().timeZone : "";

  return (
    <>
      <div className="tile__k">
        <Icon name="clock" /> Local time
      </div>
      <div className="clock__time">
        {t}
        {now && (
          <span style={{ fontSize: "0.4em", marginLeft: 8 }}>{ap}</span>
        )}
      </div>
      <div className="clock__sub">Tangerang · {tz}</div>
    </>
  );
}

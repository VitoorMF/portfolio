"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: site.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

/** Local time in Rio. Renders a stable placeholder on the server to avoid hydration mismatches. */
export function LiveClock({ className }: { className?: string }) {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setNow(format.format(new Date()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={`tabular-nums ${className ?? ""}`} suppressHydrationWarning>
      {now ?? "--:--:--"}
    </span>
  );
}

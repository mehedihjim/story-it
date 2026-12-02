"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

/* Clock store: subscribe() ticks every second, getSnapshot() returns the current time */
function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}

// Snapshot must be a stable primitive between ticks, so we use whole seconds.
const getSnapshot = () => Math.floor(Date.now() / 1000) * 1000;

// Server (and hydration) snapshot: no time known yet
const getServerSnapshot = () => null;

export default function Topbar() {
  const timestamp = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const now = timestamp === null ? null : new Date(timestamp);

  return (
    <div className="bg-zinc-950 text-xs text-zinc-300">
      <div className="mx-auto flex h-9 max-w-360 items-center justify-between px-4 sm:px-6 lg:px-8">
        <p className="hidden items-center gap-2 sm:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <time
            dateTime={now?.toISOString()}
            className="tabular-nums"
            suppressHydrationWarning
          >
            {now ? formatter.format(now) : "\u00A0"}
          </time>
        </p>

        <div className="flex w-full items-center justify-between gap-6 sm:w-auto sm:justify-end">
          <a
            href="mailto:hello@example.com"
            className="transition-colors hover:text-primary"
          >
            hello@example.com
          </a>
          <a
            href="tel:+420000000000"
            className="transition-colors hover:text-primary"
          >
            +420 000 000 000
          </a>
        </div>
      </div>
    </div>
  );
}

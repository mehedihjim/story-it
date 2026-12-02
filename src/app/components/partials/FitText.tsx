"use client";

import { useLayoutEffect, useRef } from "react";

export default function FitText({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const text = textRef.current;
    if (!wrap || !text) return;

    let cancelled = false;
    let lastWidth = 0;

    const fit = () => {
      if (cancelled) return;
      const target = wrap.clientWidth;
      if (target === 0) return;

      // measure at a known size, then scale to the container width
      text.style.fontSize = "100px";
      const textWidth = text.scrollWidth;
      if (textWidth > 0) {
        text.style.fontSize = `${(100 * target) / textWidth}px`;
      }
      lastWidth = target;
    };

    fit();

    // only react to WIDTH changes (height changes come from our own font-size edits)
    const ro = new ResizeObserver(() => {
      if (wrap.clientWidth !== lastWidth) fit();
    });
    ro.observe(wrap);

    // re-fit once the web font has loaded
    document.fonts?.ready.then(fit);

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={wrapRef} className="w-full overflow-hidden">
      <span
        ref={textRef}
        className={`inline-block whitespace-nowrap leading-[0.95] ${className}`}
        style={{ fontSize: "10vw" }}
      >
        {children}
      </span>
    </div>
  );
}

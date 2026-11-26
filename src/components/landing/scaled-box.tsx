"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Renders a fixed-size Figma composition (designed at width × height px)
 * and scales it down to fit its parent's width, never above 1.
 */
export function ScaledBox({
  width,
  height,
  className,
  children,
}: {
  width: number;
  height: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / width));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div ref={ref} className={className} style={{ width: "100%", maxWidth: width, height: height * scale }}>
      <div style={{ width, height, transform: `scale(${scale})`, transformOrigin: "top left" }} className="relative">
        {children}
      </div>
    </div>
  );
}

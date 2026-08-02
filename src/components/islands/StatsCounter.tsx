import React, { useEffect, useRef, useState } from "react";

interface StatsCounterProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  durationMs?: number;
  prefix?: string;
  suffix?: string;
  label?: string;
}

export default function StatsCounter({
  value,
  durationMs = 1200,
  prefix = "",
  suffix = "",
  label,
  className = "",
  ...rest
}: StatsCounterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started) {
            setStarted(true);
          }
        });
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    // Respect prefers-reduced-motion: jump straight to the final value.
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    const from = 0;
    const to = value;

    let raf = 0;
    const tick = (t: number) => {
      const elapsed = t - start;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const current = Math.round(from + (to - from) * eased);
      setDisplay(current);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, value, durationMs]);

  return (
    <div ref={ref} className={`text-center ${className}`} {...rest}>
      <div className="text-4xl font-extrabold tracking-tight text-white">
        {prefix}
        {display.toLocaleString()}
        {suffix}
      </div>
      {label && <div className="mt-1 text-sm text-slate-200/90">{label}</div>}
    </div>
  );
}

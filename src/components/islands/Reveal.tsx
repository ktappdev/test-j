import React, { useEffect, useRef, useState } from "react";

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: keyof JSX.IntrinsicElements;
  effect?: "fade" | "up" | "down";
  delayMs?: number;
  once?: boolean;
}

export default function Reveal({
  as = "div",
  effect = "up",
  delayMs = 0,
  once = true,
  className = "",
  children,
  ...rest
}: RevealProps) {
  const Tag: any = as;
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  // Respect prefers-reduced-motion: reveal immediately, skip the animation.
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    const el = ref.current as Element | null;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  const baseHidden = "opacity-0 will-change-transform";
  const baseShown = "opacity-100";

  const motionClass = (() => {
    switch (effect) {
      case "down":
        return visible
          ? "translate-y-0 animate-fade-in-down"
          : "-translate-y-3";
      case "fade":
        return visible ? "" : "";
      case "up":
      default:
        return visible ? "translate-y-0 animate-fade-in-up" : "translate-y-3";
    }
  })();

  const stateClass = visible ? baseShown : baseHidden;

  return (
    <Tag
      ref={ref}
      data-reveal
      className={`transition-all duration-700 ease-out ${stateClass} ${motionClass} ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

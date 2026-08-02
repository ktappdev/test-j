import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, ReactNode } from "react";
import TriptychPanel from "./TriptychPanel";

// useLayoutEffect warns on SSR (client-only hook). Fall back to useEffect on
// the server; the effect body is client-only anyway, so behavior is unchanged.
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface TriptychPanelData {
  number: string;
  title: string;
  color: string;
  image: string;
  body: string;
  href: string;
  bullets: string[];
  icon: ReactNode;
}

const PANELS: TriptychPanelData[] = [
  {
    number: "01",
    title: "Farming",
    color: "#22C55E",
    image: "/images/farming.jpg",
    href: "/farming",
    // Placeholder copy — refine later with real vertical copy
    body: "Fresh Guyanese produce from our fields — bora, okra, callaloo — straight to your table.",
    bullets: [
      "Field-to-market fresh produce",
      "Bora, okra, callaloo & more",
      "Wholesale and retail supply",
    ],
    icon: (
      <svg
        className="h-10 w-10"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M7 20h10" />
        <path d="M10 20c5.5-2.5.8-6.4 3-10" />
        <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
        <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Real Estate",
    color: "#EF4444",
    image: "/images/living-room.jpg",
    href: "/real-estate",
    // Placeholder copy — refine later with real vertical copy
    body: "Property sales, rentals and brokerage across Georgetown and the regions of Guyana.",
    bullets: [
      "Sales & brokerage",
      "Rentals & property management",
      "Guidance through every step",
    ],
    icon: (
      <svg
        className="h-10 w-10"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Auditing",
    color: "#A855F7",
    image: "/images/image_11.jpeg",
    href: "/auditing",
    // Placeholder copy — refine later with real vertical copy
    body: "Trusted audits, bookkeeping and tax compliance for businesses in Guyana.",
    bullets: [
      "Statutory audits & assurance",
      "Bookkeeping and payroll",
      "Tax planning and filing",
    ],
    icon: (
      <svg
        className="h-10 w-10"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
        <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
        <path d="M7 21h10" />
        <path d="M12 3v18" />
        <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Tax",
    color: "#6366F1",
    image: "/images/image_11.jpeg",
    href: "/tax",
    body: "Tax Planning and Consultancy • Tax Administration • VAT • PAYE • NIS • Compliance",
    bullets: [
      "Tax Planning & Consultancy",
      "Return Filing & Compliance (VAT, PAYE)",
      "NIS Returns",
      "Income Tax Liaison",
    ],
    icon: (
      <svg
        className="h-10 w-10"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M9 6h6" />
        <path d="m9 15 6-6" />
        <circle cx="9" cy="10" r="1" />
        <circle cx="15" cy="14" r="1" />
      </svg>
    ),
  },
];

/**
 * Interactive Triptych — the page IS the choice. Four photo panels in a
 * split-screen grid with a dark gradient overlay. Desktop: hover expands a
 * panel (siblings recede). Mobile: tap toggles a locked expansion. Click
 * (either) locks a panel open with a detail overlay. Respects
 * prefers-reduced-motion.
 */
export default function Triptych() {
  const [locked, setLocked] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [reduced, setReduced] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useIsomorphicLayoutEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const rmq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setIsMobile(!mq.matches);
      setReduced(rmq.matches);
    };
    update();
    mq.addEventListener("change", update);
    rmq.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      rmq.removeEventListener("change", update);
    };
  }, []);

  // Desktop: locked (click) takes precedence over hover. Mobile: hover never applies.
  const activeIndex = isMobile ? locked : locked ?? hovered;

  const handleActivate = (i: number) => {
    setLocked((prev) => (prev === i ? null : i));
    setHovered(null);
  };

  const setPanelRef = (el: HTMLDivElement | null, i: number) => {
    panelRefs.current[i] = el;
  };

  // Arrow keys move focus between panels (wrap around). Enter/Space handled
  // per-panel in TriptychPanel.
  const handleKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (
      e.key !== "ArrowRight" &&
      e.key !== "ArrowLeft" &&
      e.key !== "ArrowDown" &&
      e.key !== "ArrowUp"
    ) {
      return;
    }
    const current = panelRefs.current.findIndex((el) => el === document.activeElement);
    if (current === -1) return;
    e.preventDefault();
    const count = PANELS.length;
    const delta = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    const next = (current + delta + count) % count;
    panelRefs.current[next]?.focus();
  };

  const flexGrowFor = (i: number) => {
    if (activeIndex === i) return 2;
    return activeIndex === null ? 1 : 0.5;
  };

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label="Choose a business vertical"
      onMouseLeave={() => setHovered(null)}
      onKeyDown={handleKeyDown}
      className="relative flex min-h-screen w-full flex-col md:flex-row"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between px-5 py-4 sm:px-8 sm:py-6">
        <a
          href="/"
          aria-label="JIVISHGY home"
          className="pointer-events-auto rounded-sm bg-black/60 px-3 py-2 text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/50"
        >
          <span className="block font-display text-lg font-bold leading-none tracking-tight sm:text-xl">
            JIVISHGY
          </span>
          <span className="mt-1 block font-mono text-[0.6rem] font-medium uppercase tracking-[0.18em] text-white/90 sm:text-[0.65rem]">
            Georgetown, Guyana
          </span>
        </a>
      </div>
      {PANELS.map((p, i) => (
        <TriptychPanel
          key={p.number}
          {...p}
          index={i}
          isLast={i === PANELS.length - 1}
          isActive={activeIndex === i}
          isLocked={locked === i}
          reduced={reduced}
          flexGrow={flexGrowFor(i)}
          onActivate={handleActivate}
          onClose={() => setLocked(null)}
          onHoverStart={() => {
            if (!isMobile) setHovered(i);
          }}
          onHoverEnd={() => setHovered(null)}
          panelRef={setPanelRef}
        />
      ))}
    </div>
  );
}

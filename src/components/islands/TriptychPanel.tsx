import type { CSSProperties, ReactNode } from "react";

interface TriptychPanelProps {
  number: string;
  title: string;
  color: string;
  image: string;
  body: string;
  href: string;
  bullets: string[];
  icon: ReactNode;
  index: number;
  isLast: boolean;
  isActive: boolean; // expanded — via hover (desktop) or lock (click)
  isLocked: boolean; // click-locked (shows detail overlay)
  reduced: boolean;
  flexGrow: number;
  onActivate: (index: number) => void;
  onClose: () => void;
  onHoverStart: (index: number) => void;
  onHoverEnd: () => void;
  panelRef: (el: HTMLButtonElement | null, index: number) => void;
}

/**
 * One panel of the Interactive Triptych. Hover expands it on desktop, while
 * the panel trigger handles click and keyboard activation on mobile. When
 * click-locked it reveals a detail overlay with bullets + links. Reduced-motion
 * disables all transitions.
 */
export default function TriptychPanel({
  number,
  title,
  color,
  image,
  body,
  href,
  bullets,
  icon,
  index,
  isLast,
  isActive,
  isLocked,
  reduced,
  flexGrow,
  onActivate,
  onClose,
  onHoverStart,
  onHoverEnd,
  panelRef,
}: TriptychPanelProps) {
  // Summary content (icon + body + CTA) shows while hover-expanded on desktop,
  // never while click-locked — the locked state shows the detail overlay instead.
  const showSummary = isActive && !isLocked;

  // Cinematic motion: same ease-out-quint easing the site's view-transition
  // chrome uses (Layout.astro), so the triptych feels part of the same system.
  const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
  // Panel expands first (650ms flex-grow); content fades in ~120ms later so
  // the sequence reads: grow → reveal. On hide there is no delay — content
  // exits while the panel recedes.
  const revealDelay = "120ms";
  const flexMotion = reduced ? "none" : `flex-grow 650ms ${EASE}`;
  const showMotion = reduced
    ? "none"
    : `opacity 550ms ${EASE} ${revealDelay}, transform 550ms ${EASE} ${revealDelay}`;
  const hideMotion = reduced
    ? "none"
    : "opacity 300ms ease, transform 300ms ease";
  const labelShow = reduced ? "none" : `opacity 450ms ${EASE} ${revealDelay}`;
  const labelHide = reduced ? "none" : "opacity 250ms ease";
  const borderClass = isLast ? "" : "border-b md:border-r border-white/15";

  // Photo background + dark gradient overlay: white text on the darker bottom
  // half passes WCAG AA (4.5:1). Brand color survives as a 4px accent top edge.
  const panelStyle: CSSProperties = {
    flexGrow,
    transition: flexMotion,
    willChange: "flex-grow",
    backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.65) 45%, rgba(0,0,0,0.8) 100%), url(${image})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    borderTop: `4px solid ${color}`,
  };

  return (
    <div
      onMouseEnter={() => onHoverStart(index)}
      onMouseLeave={onHoverEnd}
      style={panelStyle}
      className={`relative flex-1 min-h-[120px] min-w-[64px] touch-manipulation select-none overflow-hidden md:min-h-0 md:basis-auto ${borderClass}`}
    >
      {/* Keyboard and pointer trigger stays separate from links/buttons below. */}
      <button
        ref={(el) => panelRef(el, index)}
        type="button"
        aria-expanded={isActive}
        aria-label={`${title} — ${body.split(".")[0]}`}
        onClick={() => onActivate(index)}
        className="absolute inset-0 z-0 cursor-pointer rounded-none focus-visible:outline-4 focus-visible:outline-white/60 focus-visible:outline-offset-[-4px]"
      />

      {/* Close button — only when click-locked */}
      {isLocked && (
        <button
          type="button"
          aria-label={`Close ${title}`}
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="absolute left-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      )}

      {/* Giant vertical number */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1 text-7xl font-black leading-none text-white opacity-20 md:text-9xl"
      >
        {number}
      </span>

      {/* Desktop vertical label (rotated) — fades out when panel expands */}
      <div
        aria-hidden="true"
        style={{ transition: isActive ? labelHide : labelShow }}
        className={`pointer-events-none absolute inset-y-0 left-0 hidden items-center md:flex ${
          isActive ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="px-4 font-display text-2xl font-black uppercase tracking-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)] [transform:rotate(180deg)] [writing-mode:vertical-rl]">
          {title}
        </span>
      </div>

      {/* Mobile horizontal label — hides while locked (overlay covers content) */}
      <div
        aria-hidden="true"
        style={{ transition: isLocked ? labelHide : labelShow }}
        className={`pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center md:hidden ${
          isLocked ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="px-4 font-display text-2xl font-black uppercase tracking-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]">
          {title}
        </span>
      </div>

      {/* Summary content — icon, body, CTA. Visible when hover-expanded (desktop). */}
      <div
        aria-hidden={!showSummary}
        style={{ transition: showSummary ? showMotion : hideMotion }}
        className={`absolute inset-0 z-[1] flex flex-col items-center justify-center gap-5 px-6 text-center md:px-14 ${
          showSummary ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <span className="shrink-0 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">{icon}</span>
        <p className="max-w-md text-base font-medium leading-relaxed text-white/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] md:text-lg">
          {body}
        </p>
        <a
          href={href}
          tabIndex={showSummary ? 0 : -1}
          className="group inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-display text-base font-bold text-black transition-colors hover:bg-black hover:text-white"
        >
          Explore {title}
          <svg
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </a>
      </div>

      {/* Detail overlay — slides up from bottom when click-locked. Reveals
          after the panel has started growing (120ms delay), hides instantly. */}
      <div
        aria-hidden={!isLocked}
        style={{
          transition: reduced
            ? "none"
            : isLocked
              ? `transform 550ms ${EASE} ${revealDelay}`
              : "transform 300ms ease",
        }}
        className={`absolute inset-x-0 bottom-0 z-10 bg-black/30 ${
          isLocked ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="px-6 py-6 md:px-10 md:py-8">
          {/* Key details for this vertical */}
          <ul className="space-y-2.5">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2.5 font-semibold text-white">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={href}
              tabIndex={isLocked ? 0 : -1}
              className="font-display text-base font-bold uppercase tracking-tight text-white underline underline-offset-4 transition-colors hover:text-black"
            >
              Learn More
            </a>
            <a
              href="/contact"
              tabIndex={isLocked ? 0 : -1}
              className="rounded-lg bg-white px-5 py-2.5 font-display text-base font-bold text-black transition-colors hover:bg-black hover:text-white"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useLayoutEffect, useEffect, useRef } from "react";

// useLayoutEffect warns on SSR (client-only hook). Fall back to useEffect on
// the server; the effect body is client-only anyway, so behavior is unchanged.
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
import { gsap } from "gsap";
import "./AnimatedLogo.css";

const VB_H = 2570;
const LH = 514;
const NEUTRAL = "saturate(1) brightness(1) drop-shadow(0px 0px 0px rgba(0,0,0,0))";

interface Layer {
  id: string;
  clipId: string;
  label: string;
  color: string;
  arrow: string;
  href: string;
  y: number;
}

const LAYERS: Layer[] = [
  { id: "layer-start", clipId: "clip-start", label: "Home", color: "#3b82f6", arrow: "arrow-start", href: "/main", y: 0 },
  { id: "layer-farming", clipId: "clip-farming", label: "Agriculture", color: "#22c55e", arrow: "arrow-farming", href: "/farming", y: 514 },
  { id: "layer-realestate", clipId: "clip-realestate", label: "Real Estate", color: "#ef4444", arrow: "arrow-real-estate", href: "/real-estate", y: 1028 },
  { id: "layer-legal", clipId: "clip-legal", label: "Auditing & Accounting", color: "#a855f7", arrow: "arrow-auditing", href: "/auditing", y: 1542 },
  { id: "layer-contact", clipId: "clip-contact", label: "Tax", color: "#06b6d4", arrow: "arrow-contact", href: "/tax", y: 2056 },
];

const tint = (color: string): string => {
  const h = color.slice(1);
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `saturate(1.35) brightness(1.12) drop-shadow(0px 0px 28px rgba(${r},${g},${b},0.55))`;
};

interface AnimatedLogoProps {
  forceMotion?: boolean;
}

export default function AnimatedLogo({ forceMotion = false }: AnimatedLogoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const labelTextRef = useRef<HTMLSpanElement | null>(null);
  const hintRef = useRef<HTMLDivElement | null>(null);
  const outerRefs = useRef<(SVGGElement | null)[]>([]);
  const innerRefs = useRef<(SVGGElement | null)[]>([]);
  const sheenRefs = useRef<(SVGRectElement | null)[]>([]);
  const tappedRef = useRef<number | null>(null);
  const hoverCount = useRef(0);

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const label = labelRef.current;
    const labelText = labelTextRef.current;
    const hint = hintRef.current;
    const outers = outerRefs.current.filter((el): el is SVGGElement => el !== null);
    const inners = innerRefs.current.filter((el): el is SVGGElement => el !== null);
    const sheens = sheenRefs.current.filter((el): el is SVGRectElement => el !== null);
    const isMobile = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    const reduced =
      !forceMotion && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const origin = (i: number) => `${1000} ${LAYERS[i].y + LH / 2}`;

    // Debug: verify in DevTools console that the effect actually fires on load.
    console.log("[AnimatedLogo] effect running, reduced:", reduced, "isMobile:", isMobile);
    if (reduced) {
      console.log("[AnimatedLogo] reduced motion active — animations skipped");
    }

    const floats: gsap.core.Tween[] = [];
    const pauseFloats = () => floats.forEach((t) => t.pause());
    const resumeFloats = () => floats.forEach((t) => t.play());

    const ctx = gsap.context(() => {
      gsap.set(inners, { filter: NEUTRAL });
      // Set SVG origins once, before any tween: svgOrigin inside a fromTo gets
      // mangled because GSAP reads the from-state matrix before applying it.
      gsap.set(outers, { svgOrigin: (i: number) => origin(i) });
      gsap.set(inners, { svgOrigin: (i: number) => origin(i) });
      if (!reduced) {
        // Load-in: bottom → top (last layer first), ~0.9s total
        container.classList.add("gsap-loading");
        // Pin the from-state on ALL layers before paint: with a staggered
        // fromTo, immediateRender only pins the first element's from-state —
        // the rest keep their painted (to) state until their stagger start,
        // reading as a flash / no animation. Upfront gsap.set fixes that.
        gsap.set(outers, { y: 40, opacity: 0, scale: 0.96 });
        gsap.fromTo(
          outers,
          { y: 40, opacity: 0, scale: 0.96 },
          {
            y: 0, opacity: 1, scale: 1,
            duration: 0.5, ease: "power3.out",
            stagger: { each: 0.1, from: "end" },
            willChange: "transform, opacity",
            onComplete: () => {
              container.classList.remove("gsap-loading");
              ctx.float();
            },
          }
        );
      }
    }, container);
    console.log("[AnimatedLogo] gsap context created, layers:", outers.length);

    // Idle float: per-layer duration/phase sine sway
    ctx.add("float", () => {
      outers.forEach((el, i) => {
        floats.push(
          gsap.to(el, {
            y: i % 2 === 0 ? 6 : -6,
            rotation: i % 2 === 0 ? 0.3 : -0.3,
            duration: 6 + i * 0.7,
            repeat: -1, yoyo: true, ease: "sine.inOut",
            delay: i * 0.8,
            paused: hoverCount.current > 0,
            willChange: "transform",
          })
        );
      });
    });

    // Hover: scale + brand tint + colored glow (inner g; CSS dims siblings)
    const hoverTween = (i: number, on: boolean) => {
      const inner = inners[i];
      if (!inner) return;
      gsap.to(inner, {
        scale: on ? 1.08 : 1,
        filter: on ? tint(LAYERS[i].color) : NEUTRAL,
        duration: 0.45, ease: "power3.out", overwrite: "auto",
        willChange: "transform, filter",
        clearProps: "willChange",
      });
    };
    ctx.add("hoverIn", (i: number) => hoverTween(i, true));
    ctx.add("hoverOut", (i: number) => hoverTween(i, false));

    // Sheen sweep across hovered layer's clip region
    const sheensTwn: (gsap.core.Animation | null)[] = LAYERS.map(() => null);
    ctx.add("sheen", (i: number) => {
      const sheen = sheens[i];
      if (!sheen) return;
      sheensTwn[i]?.kill();
      sheensTwn[i] = gsap
        .timeline({ onComplete: () => gsap.set(sheen, { clearProps: "willChange" }) })
        .fromTo(
          sheen,
          { x: -900, opacity: 0, willChange: "transform, opacity" },
          { x: 2300, opacity: 0.45, duration: 1.1, ease: "power2.inOut" }
        )
        .to(sheen, { opacity: 0, duration: 0.25, ease: "power2.out" }, ">-0.1");
    });

    // Click gather: clicked layer scales up, siblings recede, white flash sweep.
    // Plays on pointerdown (desktop) / second tap (mobile) before native <a>
    // navigation fires — Astro View Transitions then take over with the Phase 2
    // premium wipe, blending gather + wipe into one cinematic motion.
    ctx.add("gather", (i: number) => {
      const inner = inners[i];
      if (!inner) return;
      const siblings = inners.filter((_, j) => j !== i);
      const sheen = sheens[i];
      pauseFloats();
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
      // Clicked layer: scale 1.1 → 1.35
      tl.fromTo(inner,
        { scale: 1.1 },
        { scale: 1.35, duration: 0.28, overwrite: "auto", willChange: "transform" },
        0
      );
      // Siblings: blur + dim + scale down simultaneously.
      // Mobile: transforms/opacity only — blur/brightness filters on the large
      // rasterized logo are GPU-expensive, and the compositor handles opacity/scale.
      const siblingVars: gsap.TweenVars = isMobile
        ? { opacity: 0.25, scale: 0.92, duration: 0.28, willChange: "transform, opacity" }
        : { filter: "blur(8px) brightness(0.5)", opacity: 0.25, scale: 0.92, duration: 0.28, willChange: "transform, filter, opacity" };
      tl.to(siblings, siblingVars, 0);
      // White flash sweep across clicked layer (reuses sheen rect, brighter opacity)
      if (sheen) {
        tl.fromTo(sheen,
          { x: -900, opacity: 0.9, willChange: "transform, opacity" },
          { x: 2300, opacity: 0, duration: 0.3, ease: "power2.inOut" },
          0
        );
      }
    });

    // Pointer-parallax tilt on container (quickTo lerp, ±4deg).
    // Skipped on touch devices — no mousemove there, and preserve-3d/rotation
    // on large SVG forces repaint instead of compositor-only transforms.
    if (!reduced && !isMobile) {
      container.style.transformStyle = "preserve-3d";
      gsap.set(container, { transformPerspective: 900 });
      const rotX = gsap.quickTo(container, "rotationX", { duration: 0.5, ease: "power3.out" });
      const rotY = gsap.quickTo(container, "rotationY", { duration: 0.5, ease: "power3.out" });
      ctx.add("tilt", (nx: number, ny: number) => {
        container.style.willChange = "transform";
        rotX(ny * -8);
        rotY(nx * 8);
      });
      ctx.add("resetTilt", () => {
        gsap.to(container, {
          rotationX: 0, rotationY: 0,
          duration: 0.6, ease: "power3.out",
          onComplete: () => { container.style.willChange = "auto"; },
        });
      });
    }

    // Label show/hide (kept under reduced motion)
    const showLabel = (i: number) => {
      if (!label || !labelText) return;
      const centerY = LAYERS[i].y + LH / 2;
      label.style.top = `${(centerY / VB_H) * 100}%`;
      labelText.textContent = LAYERS[i].label;
      label.classList.add("active");
      hint?.classList.add("hidden");
    };
    const hideLabel = () => label?.classList.remove("active");

    const cleanups: Array<() => void> = [];

    outers.forEach((layer, i) => {
      if (!isMobile) {
        const enter = () => {
          showLabel(i);
          if (reduced) return;
          hoverCount.current += 1;
          if (hoverCount.current === 1) pauseFloats();
          ctx.hoverIn(i);
          ctx.sheen(i);
        };
        const leave = () => {
          hideLabel();
          if (reduced) return;
          hoverCount.current = Math.max(0, hoverCount.current - 1);
          if (hoverCount.current === 0) resumeFloats();
          ctx.hoverOut(i);
        };
        // Start gather on pointerdown — earliest possible start before click
        const pointerDown = () => {
          if (reduced) return;
          ctx.gather(i);
        };
        layer.addEventListener("pointerdown", pointerDown);
        layer.addEventListener("mouseenter", enter);
        layer.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          layer.removeEventListener("mouseenter", enter);
          layer.removeEventListener("mouseleave", leave);
          layer.removeEventListener("pointerdown", pointerDown);
        });
      } else {
        // Two-tap mobile: tap previews, tap again navigates
        const touch = (e: TouchEvent) => {
          if (tappedRef.current === i) {
            // Second tap: gather + let <a> navigate
            if (!reduced) ctx.gather(i);
            return;
          }
          e.preventDefault();
          tappedRef.current = i;
          hideLabel();
          window.setTimeout(() => showLabel(i), 50);
        };
        layer.addEventListener("touchstart", touch, { passive: false });
        cleanups.push(() => layer.removeEventListener("touchstart", touch));
      }

      // Keyboard (all devices): Enter on a focused layer runs the gather, then
      // the default <a> activation fires click → native navigation + VT wipe.
      // Keydown bubbles from the focused <a> up to this outer <g>.
      const keyDown = (e: KeyboardEvent) => {
        if (e.key !== "Enter") return;
        if (reduced) return;
        ctx.gather(i);
      };
      layer.addEventListener("keydown", keyDown);
      cleanups.push(() => layer.removeEventListener("keydown", keyDown));
    });

    const onOutside = (e: TouchEvent) => {
      const target = e.target as Element | null;
      if (target && target.closest(".logo-layer")) return;
      tappedRef.current = null;
      hideLabel();
    };
    if (isMobile) document.addEventListener("touchstart", onOutside);

    const onMove = (e: MouseEvent) => {
      if (reduced) return;
      const r = container.getBoundingClientRect();
      ctx.tilt((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
    };
    const onLeave = () => {
      if (reduced) return;
      ctx.resetTilt();
    };
    // mousemove tilt only makes sense with a real mouse pointer
    if (!isMobile) {
      container.addEventListener("mousemove", onMove);
      container.addEventListener("mouseleave", onLeave);
    }

    return () => {
      ctx.revert();
      cleanups.forEach((c) => c());
      if (!isMobile) {
        container.removeEventListener("mousemove", onMove);
        container.removeEventListener("mouseleave", onLeave);
      }
      if (isMobile) document.removeEventListener("touchstart", onOutside);
      container.classList.remove("gsap-loading");
    };
  }, [forceMotion]);

  return (
    <>
      <div
        ref={containerRef}
        className="relative w-[65vw] h-[65vh] max-h-[70vh] flex items-center justify-center z-10 logo-container"
      >
        <svg
          viewBox="0 0 2000 2570"
          className="w-full h-full drop-shadow-2xl"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {LAYERS.map((l) => (
              <clipPath key={l.clipId} id={l.clipId}>
                <rect x="0" y={l.y} width="2000" height={LH} />
              </clipPath>
            ))}
            <linearGradient id="sheen-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.4" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>

          {LAYERS.map((l, i) => (
            <g
              key={l.id}
              ref={(el) => { outerRefs.current[i] = el; }}
              className="logo-layer"
              data-label={l.label}
              data-color={l.color}
              data-arrow={l.arrow}
            >
              <g
                ref={(el) => { innerRefs.current[i] = el; }}
                className="logo-layer-inner"
              >
                <image href="/logo.svg" width="2000" height="2570" clipPath={`url(#${l.clipId})`} />
                <rect
                  ref={(el) => { sheenRefs.current[i] = el; }}
                  className="logo-sheen"
                  aria-hidden="true"
                  x="-900"
                  y={l.y}
                  width="900"
                  height={LH}
                  fill="url(#sheen-grad)"
                  clipPath={`url(#${l.clipId})`}
                />
                <a href={l.href} aria-label={l.label}>
                  <rect x="0" y={l.y} width="2000" height={LH} fill="transparent" className="hover-area" />
                </a>
              </g>
            </g>
          ))}
        </svg>

        <div id="hover-label" ref={labelRef} className="glass-label">
          <span id="label-text" ref={labelTextRef}></span>
        </div>
      </div>

      <div id="floating-hint" ref={hintRef} className="floating-hint" aria-hidden="true">
        <svg className="w-5 h-5 inline-block mr-2 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
          />
        </svg>
        <span className="hidden md:inline">Hover over the logo to explore</span>
        <span className="md:hidden">Tap the logo to explore</span>
      </div>
    </>
  );
}

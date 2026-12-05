"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import s from "./home.module.css";

export function HandoffIllustration() {
  const figure = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = figure.current;
    if (!node) return;

    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = true;
    let started = false;
    let visibilityObserver: IntersectionObserver | undefined;
    const routeImage = node.querySelector<HTMLImageElement>(`.${s.routeReveal} img`);

    const revealWhenVisible = () => {
      if (started || !active || reduceMotion.matches) return;
      const routeImage = node.querySelector<HTMLImageElement>(`.${s.routeReveal} img`);
      if (!routeImage || !routeImage.complete || routeImage.naturalWidth === 0) return;
      started = true;

      const reveal = () => {
        if (!active || reduceMotion.matches) return;
        node.dataset.routeSupported = "true";
        node.dataset.routeReveal = "preparing";
        requestAnimationFrame(() => {
          if (active && !reduceMotion.matches) node.dataset.routeReveal = "revealing";
        });
      };

      if (!("IntersectionObserver" in window)) {
        reveal();
        return;
      }

      visibilityObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          visibilityObserver?.disconnect();
          reveal();
        }
      }, { threshold: 0.1 });
      visibilityObserver.observe(node);
    };

    const waitForOpening = () => {
      if (root.classList.contains("marde-opening-finished")) revealWhenVisible();
    };
    routeImage?.addEventListener("load", revealWhenVisible);
    const openingObserver = new MutationObserver(waitForOpening);
    openingObserver.observe(root, { attributes: true, attributeFilter: ["class"] });
    waitForOpening();

    const motionChanged = () => {
      if (reduceMotion.matches) {
        visibilityObserver?.disconnect();
        delete node.dataset.routeReveal;
        delete node.dataset.routeSupported;
      } else {
        waitForOpening();
      }
    };
    reduceMotion.addEventListener("change", motionChanged);

    return () => {
      active = false;
      visibilityObserver?.disconnect();
      openingObserver.disconnect();
      routeImage?.removeEventListener("load", revealWhenVisible);
      reduceMotion.removeEventListener("change", motionChanged);
    };
  }, []);

  return <figure ref={figure} className={s.neighborhood}>
    <svg width="0" height="0" aria-hidden="true">
      <filter id="paper-ink" colorInterpolationFilters="sRGB">
        <feColorMatrix values="2 -1 0 0 0  2 -1 0 0 0  2 -1 0 0 0  0 0 0 1 0" />
      </filter>
      <filter id="remove-route" colorInterpolationFilters="sRGB">
        <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -8 8 0 0 1" />
      </filter>
      <filter id="route-only" colorInterpolationFilters="sRGB">
        <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  16 -16 0 0 0" />
      </filter>
      <mask id="handoff-route-mask" maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox">
        <rect width="1" height="1" fill="black" />
        <path className={s.routeStroke} d="M.347 .783 C.354 .756 .364 .747 .374 .746 C.386 .744 .395 .746 .406 .748 C.424 .752 .448 .769 .472 .771 C.484 .772 .491 .758 .499 .744 C.509 .726 .522 .704 .535 .681 C.543 .665 .55 .65 .555 .645 C.57 .62 .61 .53 .659 .455" fill="none" stroke="white" strokeWidth=".014" strokeLinecap="round" strokeDasharray="1" strokeDashoffset="0" pathLength="1" />
      </mask>
    </svg>
    {[false, true].map(mask => <picture key={String(mask)} className={mask ? s.gateMask : undefined}>
      <source media="(max-width: 600px)" srcSet="/illustrations/handoff-640.webp" />
      <Image src="/illustrations/handoff-1200.webp" width={1200} height={800} unoptimized loading="eager"
        fetchPriority={mask ? "auto" : "high"}
        alt={mask ? "" : "Residential street with a route from the curb to an outdoor handoff at the front gate."} />
    </picture>)}
    <picture className={s.routeReveal} data-route-reveal>
      <source media="(max-width: 600px)" srcSet="/illustrations/handoff-640.webp" />
      <Image src="/illustrations/handoff-1200.webp" width={1200} height={800} unoptimized loading="eager" alt="" />
    </picture>
  </figure>;
}

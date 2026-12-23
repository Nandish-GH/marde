"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function Motion() {
  const pathname = usePathname();
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine) and (forced-colors: none)");
    const countFrames = new Map<HTMLElement, number>();
    let dispose = () => {};
    const finalCounts = () => {
      countFrames.forEach(cancelAnimationFrame);
      countFrames.clear();
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        el.textContent = el.dataset.count!;
      });
    };
    const animateCount = (el: HTMLElement) => {
      const raw = el.dataset.count!;
      const value = Number(raw);
      const precision = raw.includes(".") ? raw.length - raw.indexOf(".") - 1 : 0;
      const previousFrame = countFrames.get(el);
      if (previousFrame !== undefined) cancelAnimationFrame(previousFrame);
      const started = performance.now();
      el.textContent = (0).toFixed(precision);
      const tick = (now: number) => {
        const progress = Math.min((now - started) / 600, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = (value * eased).toFixed(precision);
        if (progress < 1) {
          countFrames.set(el, requestAnimationFrame(tick));
        } else {
          el.textContent = raw;
          countFrames.delete(el);
        }
      };
      countFrames.set(el, requestAnimationFrame(tick));
    };
    const setup = () => {
      dispose();
      const root = document.documentElement;
      const cleanups: (() => void)[] = [];
      root.classList.add("marde-intro-complete");
      const motionElements = document.querySelectorAll<HTMLElement>(
        "main:not([data-profile]) section, main:not([data-profile]) article, main:not([data-profile]) header[data-reveal], main:not([data-profile]) form, main:not([data-profile]) [data-reveal]",
      );
      if (reduce.matches || !("IntersectionObserver" in window)) {
        motionElements.forEach((el) => {
          el.dataset.motionState = "visible";
        });
        finalCounts();
      } else {
        const observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              const element = entry.target as HTMLElement;
              element.dataset.motionState = "visible";
              if (element.matches('[data-reveal="stat"]')) {
                element.querySelectorAll<HTMLElement>("[data-count]").forEach(animateCount);
              }
              observer.unobserve(element);
            }
          },
          { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
        );
        motionElements.forEach((el) => {
          el.dataset.motionState = "pending";
          observer.observe(el);
        });
        root.classList.add("marde-motion-ready");
        cleanups.push(() => {
          observer.disconnect();
          motionElements.forEach((el) => {
            el.dataset.motionState = "visible";
          });
          root.classList.remove("marde-motion-ready");
        });
        cleanups.push(() => {
          countFrames.forEach(cancelAnimationFrame);
          countFrames.clear();
          finalCounts();
        });
      }
      const scrollHeader = () =>
        document
          .querySelector<HTMLElement>("[data-v2-header]")
          ?.setAttribute("data-scrolled", String(window.scrollY > 30));
      scrollHeader();
      window.addEventListener("scroll", scrollHeader, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", scrollHeader));
      if (!reduce.matches) {
        if (fine.matches) {
          const pointerMove = (event: PointerEvent) => {
            const el = cursor.current;
            if (!el || event.pointerType === "touch") return;
            const target = event.target as HTMLElement;
            el.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
            root.classList.add("v2-cursor-ready");
            el.dataset.visible = String(
              !target.closest('input,textarea,select,[contenteditable="true"],iframe'),
            );
          };
          const hide = () => {
            root.classList.remove("v2-cursor-ready");
            if (cursor.current) cursor.current.dataset.visible = "false";
          };
          document.addEventListener("pointermove", pointerMove, { passive: true });
          document.addEventListener("pointerleave", hide);
          window.addEventListener("blur", hide);
          cleanups.push(() => {
            document.removeEventListener("pointermove", pointerMove);
            document.removeEventListener("pointerleave", hide);
            window.removeEventListener("blur", hide);
            hide();
          });
        }
      } else {
        finalCounts();
      }
      dispose = () => cleanups.forEach((cleanup) => cleanup());
    };
    setup();
    reduce.addEventListener("change", setup);
    fine.addEventListener("change", setup);
    return () => {
      dispose();
      reduce.removeEventListener("change", setup);
      fine.removeEventListener("change", setup);
    };
  }, [pathname]);
  return (
    <div className="v2-cursor" ref={cursor} aria-hidden="true">
      <span />
      <span />
    </div>
  );
}

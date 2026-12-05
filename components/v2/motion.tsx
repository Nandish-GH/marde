"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function Motion() {
  const pathname = usePathname();
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const countFrames = new Map<HTMLElement, number>();
    let dispose = () => {};
    const finalCounts = () => {
      countFrames.forEach(cancelAnimationFrame);
      countFrames.clear();
      document.querySelectorAll<HTMLElement>("[data-count]").forEach(el => { el.textContent = el.dataset.count!; });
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
        const progress = Math.min((now - started) / 1350, 1);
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
      const cleanups: (()=>void)[] = [];
      root.classList.add("marde-intro-complete");
      const motionElements = document.querySelectorAll<HTMLElement>("main:not([data-profile]) section, main:not([data-profile]) article, main:not([data-profile]) header[data-reveal], main:not([data-profile]) form, main:not([data-profile]) [data-reveal]");
      if (reduce.matches || !("IntersectionObserver" in window)) {
        motionElements.forEach(el => {
          el.dataset.motionState = "visible";
          el.style.removeProperty("--marde-motion-order");
        });
        finalCounts();
      } else {
        const observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const element = entry.target as HTMLElement;
            element.dataset.motionState = "visible";
            if (element.matches('[data-reveal="stat"]')) {
              element.querySelectorAll<HTMLElement>("[data-count]").forEach(animateCount);
            }
            observer.unobserve(element);
          }
        }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
        motionElements.forEach((el, index) => {
          el.style.setProperty("--marde-motion-order", String(index % 5));
          el.dataset.motionState = "pending";
          observer.observe(el);
        });
        root.classList.add("marde-motion-ready");
        cleanups.push(() => {
          observer.disconnect();
          motionElements.forEach(el => {
            el.dataset.motionState = "visible";
            el.style.removeProperty("--marde-motion-order");
          });
          root.classList.remove("marde-motion-ready");
        });
        cleanups.push(() => {
          countFrames.forEach(cancelAnimationFrame);
          countFrames.clear();
          finalCounts();
        });
      }
      const scrollHeader = () => document.querySelector<HTMLElement>("[data-v2-header]")?.setAttribute("data-scrolled", String(window.scrollY>30));
      scrollHeader();
      window.addEventListener("scroll",scrollHeader,{passive:true});
      cleanups.push(()=>window.removeEventListener("scroll",scrollHeader));
      if (!reduce.matches) {
        if(fine.matches){
          const pointerMove=(event:PointerEvent)=>{
            const el=cursor.current;if(!el||event.pointerType==="touch")return;
            const target=event.target as HTMLElement;
            el.style.transform=`translate3d(${event.clientX}px,${event.clientY}px,0)`;
            root.classList.add("v2-cursor-ready");
            el.dataset.visible=String(!target.closest('input,textarea,select,[contenteditable="true"],iframe'));
            el.dataset.interactive=String(Boolean(target.closest('a,button,summary,[role="button"]')));
          };
          const hide=()=>{root.classList.remove("v2-cursor-ready");if(cursor.current)cursor.current.dataset.visible="false";};
          const press=()=>{if(cursor.current)cursor.current.dataset.pressed="true";};
          const release=()=>{if(cursor.current)cursor.current.dataset.pressed="false";};
          document.addEventListener("pointermove",pointerMove,{passive:true});document.addEventListener("pointerleave",hide);window.addEventListener("blur",hide);document.addEventListener("pointerdown",press);document.addEventListener("pointerup",release);
          cleanups.push(()=>{document.removeEventListener("pointermove",pointerMove);document.removeEventListener("pointerleave",hide);window.removeEventListener("blur",hide);document.removeEventListener("pointerdown",press);document.removeEventListener("pointerup",release);hide();});
        }
      }else{finalCounts();}
      dispose=()=>cleanups.forEach(cleanup=>cleanup());
    };
    setup();reduce.addEventListener("change",setup);fine.addEventListener("change",setup);
    return()=>{dispose();reduce.removeEventListener("change",setup);fine.removeEventListener("change",setup);};
  },[pathname]);
  return <div className="v2-cursor" ref={cursor} aria-hidden="true"><span /><span /></div>;
}

export function OpeningReveal() {
  const opening = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    // A profile-to-site client navigation must not introduce a fresh-load curtain.
    if (root.dataset.openingConsumed || (navigation && new URL(navigation.name).pathname !== location.pathname)) return;
    root.dataset.openingConsumed = "true";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const el = opening.current;
    if (!el || reduce.matches || performance.now() > 1500) return;
    el.dataset.running = "true";
    const animation = el.animate([
      { transform: "translateY(0)", offset: 0 },
      { transform: "translateY(0)", offset: .53 },
      { transform: "translateY(-102%)", offset: 1 },
    ], { duration: 1150, easing: "cubic-bezier(.76,0,.24,1)" });
    const logo = el.querySelector("img")!.animate([
      { opacity: .3, transform: "translateY(8px)" }, { opacity: 1, transform: "none" },
    ], { duration: 230, easing: "ease-out" });
    const finish = () => { delete el.dataset.running; animation.cancel(); logo.cancel(); };
    animation.finished.then(finish, () => {});
    const preferenceChanged = () => { if (reduce.matches) finish(); };
    reduce.addEventListener("change", preferenceChanged);
    return () => { finish(); reduce.removeEventListener("change", preferenceChanged); };
  }, []);
  return <div className="v2-opening" ref={opening} aria-hidden="true"><Image src="/brand/marde-logo-horizontal-light.png" alt="" width={1002} height={227} unoptimized /></div>;
}

"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function Motion() {
  const pathname = usePathname();
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    let dispose = () => {};
    const setup = () => {
      dispose();
      const root = document.documentElement;
      const cleanups: (()=>void)[] = [];
      const finalCounts = () => document.querySelectorAll<HTMLElement>("[data-count]").forEach(el=>{el.textContent=el.dataset.count!;});
      root.classList.add("marde-intro-complete");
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

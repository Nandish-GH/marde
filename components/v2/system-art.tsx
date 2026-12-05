import type { CSSProperties } from "react";
import s from "./system-art.module.css";
const glyphPaths: Record<string, string> = {
  air: "M3 15 16 5l13 10-11-3v10l-2 3-2-3V12z",
  ground: "M4 19v-6l5-4h11l5 6h3v5H4m5-5h11m-7-6v6 M8 22a3 3 0 1 0 6 0 3 3 0 1 0-6 0m12 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  nexus: "M13 4h6v6h-6zM4 22h6v6H4zm18 0h6v6h-6zM16 10v6M7 22v-6h18v6",
  modules: "M4 11h24v16H4zM11 11V7h10v4m-5 3v10m-5-5h10",
};
export function SystemGlyph({ type }: { type: string }) {
  return <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={glyphPaths[type]} /></svg>;
}

// A role diagram, deliberately not a rendering of finalized MARDE hardware.
export function SystemArt() {
  return <div className={s.scene} data-reveal="graphic" data-system-art aria-label="Conceptual architecture: Air and Ground connected through Nexus, with adaptable Modules">
    <div className={s.atmosphere} aria-hidden="true" />
    <svg className={s.terrain} viewBox="0 0 800 640" fill="none" aria-hidden="true">
      <defs><linearGradient id="terrain-fade" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#9f9f9f" stopOpacity=".05" /><stop offset=".6" stopColor="#9f9f9f" stopOpacity=".36" /><stop offset="1" stopColor="#9f9f9f" stopOpacity=".05" /></linearGradient></defs>
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-100+i*45} 650 Q${160+i*18} ${110+i*15} ${850+i*10} ${200+i*25}`} stroke="url(#terrain-fade)" />)}
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M-50 ${180+i*40} Q${300+i*12} ${370+i*9} 850 ${60+i*48}`} stroke="url(#terrain-fade)" />)}
      <path d="M192 175 C290 145 425 170 471 291 S437 408 557 447" stroke="#b3b3b3" strokeOpacity=".14" strokeWidth="16" />
      <path className={s.route} d="M192 175 C290 145 425 170 471 291 S437 408 557 447" stroke="var(--v-signal, #b9212d)" strokeWidth="2" pathLength="1" />
      <path d="M192 175 250 419 557 447M250 419 471 291" stroke="#9f9f9f" strokeDasharray="3 8" />
      <circle cx="471" cy="291" r="120" stroke="#b4b4b4" strokeOpacity=".08" /><circle cx="471" cy="291" r="170" stroke="#b4b4b4" strokeOpacity=".05" />
      <path d="M660 160h14m-7-7v14M96 471h14m-7-7v14M680 512h14m-7-7v14" stroke="#bfbfbf" strokeOpacity=".5" />
    </svg>
    <div className={`${s.node} ${s.air}`} style={{ "--node-delay": "150ms" } as CSSProperties}><div className={s.glyph}><SystemGlyph type="air" /></div><div className={s.caption}><span>01 / AIR</span><strong>Distance</strong></div></div>
    <div className={`${s.node} ${s.ground}`} style={{ "--node-delay": "300ms" } as CSSProperties}><div className={s.glyph}><SystemGlyph type="ground" /></div><div className={s.caption}><span>02 / GROUND</span><strong>Access</strong></div></div>
    <div className={`${s.node} ${s.nexus}`} style={{ "--node-delay": "450ms" } as CSSProperties}><div className={s.glyph}><SystemGlyph type="nexus" /></div><div className={s.caption}><span>03 / NEXUS</span><strong>Coordinate</strong></div></div>
    <div className={`${s.node} ${s.modules}`} style={{ "--node-delay": "600ms" } as CSSProperties}><div className={s.glyph}><SystemGlyph type="modules" /></div><div className={s.caption}><span>04 / MODULES</span><strong>Extend</strong></div></div>
    <div className={s.sceneLabel}><span className={s.plus} aria-hidden="true">+</span> INTEGRATED RESPONSE ARCHITECTURE</div>
    <p className={s.note}>System concept · Hardware in development</p>
  </div>;
}

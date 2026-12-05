import Image from "next/image";
import s from "./home.module.css";

export function HandoffIllustration() {
  return <figure className={s.neighborhood}>
    <svg width="0" height="0" aria-hidden="true">
      <filter id="paper-ink" colorInterpolationFilters="sRGB">
        <feColorMatrix values="2 -1 0 0 0  2 -1 0 0 0  2 -1 0 0 0  0 0 0 1 0" />
      </filter>
    </svg>
    {[false, true].map(mask => <picture key={String(mask)} className={mask ? s.gateMask : undefined}>
      <source media="(max-width: 600px)" srcSet="/illustrations/handoff-640.webp" />
      <Image src="/illustrations/handoff-1200.webp" width={1200} height={800} unoptimized loading="eager"
        fetchPriority={mask ? "auto" : "high"}
        alt={mask ? "" : "Residential street with a route from the curb to an outdoor handoff at the front gate."} />
    </picture>)}
  </figure>;
}

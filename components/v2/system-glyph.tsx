const glyphPaths: Record<string, string> = {
  air: "M3 15 16 5l13 10-11-3v10l-2 3-2-3V12z",
  ground: "M4 19v-6l5-4h11l5 6h3v5H4m5-5h11m-7-6v6 M8 22a3 3 0 1 0 6 0 3 3 0 1 0-6 0m12 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  nexus: "M13 4h6v6h-6zM4 22h6v6H4zm18 0h6v6h-6zM16 10v6M7 22v-6h18v6",
  modules: "M4 11h24v16H4zM11 11V7h10v4m-5 3v10m-5-5h10",
};
export function SystemGlyph({ type }: { type: string }) {
  return <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={glyphPaths[type]} /></svg>;
}

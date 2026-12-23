import Image from "next/image";

// Run in the initial HTML, before the browser parses the site chrome.
const startOpening = `(() => {
    const root = document.documentElement;
    const navigation = performance.getEntriesByType("navigation")[0];
    if (
      location.pathname !== "/" ||
      location.hash ||
      navigation?.type === "back_forward" ||
      (navigation && new URL(navigation.name).pathname !== "/") ||
      root.dataset.openingConsumed
    )
      return;
    root.dataset.openingConsumed = "true";
    try {
      if (sessionStorage.getItem("marde:opening")) return;
      sessionStorage.setItem("marde:opening", "seen");
    } catch {
      // Without session storage, avoid repeating the curtain on each reload.
      return;
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const el = document.getElementById("marde-opening");
    if (!el?.animate || reduce.matches) return;
    el.dataset.running = "true";
    const animation = el.animate(
      [
        { transform: "translateY(0)", offset: 0 },
        { transform: "translateY(0)", offset: 0.28 },
        { transform: "translateY(-102%)", offset: 1 },
      ],
      { duration: 960, easing: "cubic-bezier(.76,0,.24,1)" },
    );
    const logo = el.querySelector("img")?.animate(
      [
        { opacity: 0.3, transform: "translateY(8px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 230, easing: "ease-out" },
    );
    const finish = () => {
      delete el.dataset.running;
      animation.cancel();
      logo?.cancel();
      reduce.removeEventListener("change", preferenceChanged);
      for (const type of events) window.removeEventListener(type, finish);
    };
    const events = ["pointerdown", "keydown", "wheel", "pagehide"];
    for (const type of events) window.addEventListener(type, finish, { passive: true, once: true });
    animation.finished.then(finish, () => {});
    const preferenceChanged = () => {
      if (reduce.matches) finish();
    };
    reduce.addEventListener("change", preferenceChanged);
})();`;

export function OpeningReveal() {
  return (
    <>
      <div id="marde-opening" className="v2-opening" aria-hidden="true" suppressHydrationWarning>
        <Image src="/brand/marde-logo-horizontal-light.png" alt="" width={1002} height={227} unoptimized />
      </div>
      <script dangerouslySetInnerHTML={{ __html: startOpening }} />
    </>
  );
}

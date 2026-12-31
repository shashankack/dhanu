import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    // sections can appear just before we scroll to them
    lenis.resize();
    lenis.scrollTo(el, { duration: 1.6 });
  }
  else el.scrollIntoView();
}

/** Holds the page still while a photo is open. */
export function holdScroll(hold: boolean) {
  document.documentElement.style.overflow = hold ? "hidden" : "";
  if (hold) lenis?.stop();
  else lenis?.start();
}

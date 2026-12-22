import { createContext, useContext, useEffect, useMemo, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SmoothScrollContext = createContext({
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

/**
 * Wires Lenis smooth scrolling into GSAP's ticker so ScrollTrigger and
 * Lenis share a single animation frame. `locked` freezes scrolling (used by the loader).
 */
export function SmoothScrollProvider({ locked = false, children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;

    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = locked ? "hidden" : "";
    const lenis = lenisRef.current;
    if (lenis) (locked ? lenis.stop() : lenis.start());
  }, [locked]);

  const api = useMemo(
    () => ({
      scrollTo(target) {
        const lenis = lenisRef.current;
        if (lenis) {
          lenis.scrollTo(target, { duration: 1.6, easing: easeOutQuart });
          return;
        }
        if (target === 0) {
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        const el = typeof target === "string" ? document.querySelector(target) : target;
        el?.scrollIntoView({ behavior: "smooth" });
      },
      stop() {
        lenisRef.current?.stop();
        document.documentElement.style.overflow = "hidden";
      },
      start() {
        lenisRef.current?.start();
        document.documentElement.style.overflow = "";
      },
    }),
    []
  );

  return <SmoothScrollContext.Provider value={api}>{children}</SmoothScrollContext.Provider>;
}

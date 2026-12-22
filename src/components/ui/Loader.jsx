import { useEffect, useState } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import BrandMark from "./BrandMark.jsx";
import { profile } from "../../data/content.js";

/** Opening curtain. Counts up, then lifts away to reveal the hero. */
export default function Loader({ onDone }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) {
      onDone();
      return undefined;
    }
    const controls = animate(0, 100, {
      duration: 1.9,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => setTimeout(onDone, 250),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (reduce) return null;

  return (
    <motion.div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[80] flex flex-col justify-between bg-ink px-6 py-8 sm:px-10 lg:px-16"
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="flex items-center gap-3 text-sm text-mist">
        <BrandMark draw size={30} />
        <span>{profile.name}</span>
      </div>

      <div className="flex items-end justify-between gap-8">
        <span className="font-display text-[clamp(5rem,18vw,14rem)] font-light leading-[0.8] tracking-[-0.06em] text-snow tabular-nums">
          {count}
          <span className="text-volt">%</span>
        </span>
        <span className="mb-2 hidden max-w-[16rem] text-right text-sm leading-relaxed text-mist sm:block">
          Loading the experience
        </span>
      </div>

      <div className="absolute inset-x-6 bottom-0 h-px bg-steel sm:inset-x-10 lg:inset-x-16">
        <motion.div
          className="h-full origin-left bg-volt"
          style={{ scaleX: count / 100 }}
        />
      </div>
    </motion.div>
  );
}

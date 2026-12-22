import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** Soft ambient light that trails the cursor. Rendered only for fine pointers. */
export default function CursorLight() {
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const sx = useSpring(x, { stiffness: 90, damping: 24, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 90, damping: 24, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return undefined;
    setEnabled(true);
    const move = (e) => {
      x.set(e.clientX - 360);
      y.set(e.clientY - 360);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: sx,
        y: sy,
        background:
          "radial-gradient(circle, rgba(94,140,255,0.13) 0%, rgba(94,140,255,0.05) 38%, transparent 68%)",
      }}
      className="pointer-events-none fixed left-0 top-0 z-[1] h-[720px] w-[720px] mix-blend-screen"
    />
  );
}

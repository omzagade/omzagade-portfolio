import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useSmoothScroll } from "../../lib/SmoothScroll.jsx";
import { sections } from "../../data/content.js";

/** Vertical progress rail with section stops. Desktop only. */
export default function SideRail({ ready }) {
  const { scrollTo } = useSmoothScroll();
  const [active, setActive] = useState("home");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <motion.nav
      aria-label="Section progress"
      initial={{ opacity: 0 }}
      animate={{ opacity: ready ? 1 : 0 }}
      transition={{ duration: 1, delay: 0.9 }}
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 lg:block xl:right-9"
    >
      <div className="relative">
        <div className="absolute bottom-2 right-[5px] top-2 w-px bg-white/10" aria-hidden="true">
          <motion.div className="h-full origin-top bg-volt" style={{ scaleY: progress }} />
        </div>
        <ul className="relative flex flex-col gap-5">
          {sections.map((s) => {
            const isActive = active === s.id;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(s.id === "home" ? 0 : `#${s.id}`);
                  }}
                  aria-current={isActive ? "true" : undefined}
                  className="group flex items-center justify-end gap-3"
                >
                  <span
                    className={`text-xs transition-all duration-500 ease-[var(--ease-cine)] ${
                      isActive
                        ? "translate-x-0 text-snow opacity-100"
                        : "translate-x-2 text-mist opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                    }`}
                  >
                    {s.label}
                  </span>
                  <span
                    className={`block h-[11px] w-[11px] rounded-full border transition-all duration-500 ${
                      isActive
                        ? "border-volt bg-volt shadow-[0_0_14px_rgba(61,123,255,0.9)]"
                        : "border-white/30 bg-ink group-hover:border-volt-soft"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.nav>
  );
}

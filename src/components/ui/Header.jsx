import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import BrandMark from "./BrandMark.jsx";
import { useSmoothScroll } from "../../lib/SmoothScroll.jsx";
import { sections, profile } from "../../data/content.js";

const EASE = [0.76, 0, 0.24, 1];

/**
 * Floating brand mark + glass controls. The full navigation opens as a
 * full-screen overlay (dialog with focus trap, Escape to close).
 */
export default function Header({ ready }) {
  const { scrollTo, stop, start } = useSmoothScroll();
  const [open, setOpen] = useState(false);
  const overlayRef = useRef(null);
  const triggerRef = useRef(null);

  const go = (id) => {
    setOpen(false);
    // let the overlay start closing before the page scrolls
    setTimeout(() => scrollTo(id === "home" ? 0 : `#${id}`), 350);
  };

  useEffect(() => {
    if (!open) return undefined;
    stop();
    const overlay = overlayRef.current;
    const focusables = () => overlay.querySelectorAll("a, button");
    focusables()[0]?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab") {
        const list = [...focusables()];
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      start();
      triggerRef.current?.focus();
    };
  }, [open, stop, start]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 sm:px-10 lg:px-16"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo(0);
          }}
          aria-label={`${profile.name}, back to top`}
          className="glass pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-500 hover:border-volt-soft/60"
        >
          <BrandMark size={26} />
        </a>

        <div className="pointer-events-auto flex items-center gap-2.5">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#contact");
            }}
            className="hidden h-11 items-center rounded-full bg-snow px-5 text-sm font-medium text-ink transition-shadow duration-500 hover:shadow-[0_0_0_5px_rgba(61,123,255,0.25)] sm:inline-flex"
          >
            Contact
          </a>
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
            className="glass inline-flex h-11 items-center gap-2 rounded-full pl-5 pr-4 text-sm font-medium text-snow transition-colors duration-500 hover:border-volt-soft/60"
          >
            Menu
            <Menu size={16} aria-hidden="true" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[60] flex flex-col bg-ink/95 px-6 py-5 backdrop-blur-2xl sm:px-10 lg:px-16"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)", transition: { duration: 0.9, ease: EASE } }}
            exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.7, ease: EASE } }}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-mist">{profile.name}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="glass inline-flex h-11 items-center gap-2 rounded-full pl-5 pr-4 text-sm font-medium text-snow transition-colors duration-500 hover:border-volt-soft/60"
              >
                Close
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Sections" className="flex flex-1 flex-col justify-center">
              <ul className="space-y-1 sm:space-y-2">
                {sections.map((s, i) => (
                  <li key={s.id} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "105%" }}
                      animate={{ y: 0, transition: { duration: 0.9, delay: 0.25 + i * 0.06, ease: [0.22, 1, 0.36, 1] } }}
                    >
                      <a
                        href={`#${s.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          go(s.id);
                        }}
                        className="group flex items-baseline justify-between gap-6 py-1"
                      >
                        <span className="font-display text-[clamp(2.5rem,9vw,6.5rem)] font-light leading-[1.02] tracking-[-0.04em] text-snow/90 transition-[color,transform] duration-500 ease-[var(--ease-cine)] group-hover:translate-x-3 group-hover:text-white group-focus-visible:text-white">
                          {s.label}
                        </span>
                        <span className="hidden text-sm text-mist transition-colors duration-500 group-hover:text-volt-soft sm:block">
                          {s.hint}
                        </span>
                      </a>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

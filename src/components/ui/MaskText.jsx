import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

/**
 * Word-by-word masked reveal. Each word slides up out of an overflow mask.
 * - `lines`: array of strings, each rendered on its own block line.
 * - `trigger="view"` reveals on scroll; `trigger="ready"` reveals when `ready` becomes true.
 */
export default function MaskText({
  lines,
  as: Tag = "div",
  className = "",
  lineClassNames = [],
  delay = 0,
  stagger = 0.07,
  duration = 1.05,
  trigger = "view",
  ready = true,
}) {
  const reduce = useReducedMotion();
  const label = lines.join(" ");
  let counter = 0;

  const variants = {
    hide: { y: "112%" },
    show: (i) => ({
      y: 0,
      transition: { duration, delay: delay + i * stagger, ease: EASE },
    }),
  };

  const motionProps =
    trigger === "view"
      ? { initial: reduce ? "show" : "hide", whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } }
      : { initial: reduce ? "show" : "hide", animate: ready || reduce ? "show" : "hide" };

  return (
    <Tag className={className} aria-label={label}>
      <motion.span className="block" {...motionProps} aria-hidden="true">
        {lines.map((line, li) => (
          <span key={li} className={`block ${lineClassNames[li] ?? ""}`}>
            {line.split(" ").map((word, wi, arr) => {
              const i = counter++;
              return (
                <span key={wi} className="inline-block -mb-[0.14em] overflow-hidden pb-[0.14em] align-bottom">
                  <motion.span className="inline-block will-change-transform" variants={variants} custom={i}>
                    {word}
                  </motion.span>
                  {wi < arr.length - 1 ? "\u00A0" : ""}
                </span>
              );
            })}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

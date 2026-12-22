import { motion } from "framer-motion";

/** Three connected nodes: the site's mark. Pass `draw` to animate it in. */
export default function BrandMark({ size = 32, draw = false, className = "" }) {
  const stroke = { stroke: "#7ea6ff", strokeWidth: 1.5, strokeLinecap: "round", fill: "none" };
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden="true">
      <motion.path
        d="M9 21 16 10l7 11"
        {...stroke}
        initial={draw ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M9 21h14"
        {...stroke}
        opacity={0.5}
        initial={draw ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
      <circle cx="9" cy="21" r="2.2" fill="#f3f5f8" />
      <circle cx="16" cy="10" r="2.2" fill="#3d7bff" />
      <circle cx="23" cy="21" r="2.2" fill="#f3f5f8" />
    </svg>
  );
}

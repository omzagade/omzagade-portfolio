import { motion } from "framer-motion";

/** Quiet section name with a hairline that draws in. */
export default function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-4 text-sm text-mist">
      <span>{children}</span>
      <motion.span
        aria-hidden="true"
        className="h-px w-20 origin-left bg-gradient-to-r from-volt to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

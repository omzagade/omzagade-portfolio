import { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "../components/ui/SectionLabel.jsx";
import { about } from "../data/content.js";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const root = useRef(null);

  // the statement lights up word by word as you scroll through it
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-word",
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          scrollTrigger: { trigger: ".about-statement", start: "top 82%", end: "bottom 48%", scrub: true },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={root} className="relative px-6 py-32 sm:px-10 lg:px-16 lg:py-48">
      <div className="mx-auto max-w-[88rem]">
        <SectionLabel>About</SectionLabel>

        <p className="about-statement mt-10 max-w-[26em] font-display text-[clamp(1.75rem,4.1vw,3.9rem)] font-light leading-[1.14] tracking-[-0.025em] text-snow">
          {about.statement.split(" ").map((word, i) => (
            <span key={i} className="about-word">
              {word}{" "}
            </span>
          ))}
        </p>

        <ul className="mt-24 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-32 lg:grid-cols-5">
          {about.focus.map((f, i) => (
            <li key={f.title} className="relative pt-6">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-steel" />
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left bg-silver/60"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 1.3, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
              <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-snow">{f.title}</h3>
              <p className="mt-3 max-w-[28ch] text-[0.95rem] leading-relaxed text-mist">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

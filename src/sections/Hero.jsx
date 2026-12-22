import { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NeuralNetwork from "../components/canvas/NeuralNetwork.jsx";
import MaskText from "../components/ui/MaskText.jsx";
import Button from "../components/ui/Button.jsx";
import { useSmoothScroll } from "../lib/SmoothScroll.jsx";
import { hero, profile } from "../data/content.js";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1];
const fade = (delay) => ({
  initial: { opacity: 0, y: 18 },
  transition: { duration: 1, delay, ease: EASE },
});

export default function Hero({ ready }) {
  const { scrollTo } = useSmoothScroll();
  const root = useRef(null);
  const net = useRef(null);
  const content = useRef(null);
  const beam = useRef(null);

  // parallax: the network drifts down and dims, the copy lifts away
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const trigger = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(net.current, { yPercent: 18, scale: 1.1, opacity: 0.25, ease: "none", scrollTrigger: trigger });
      gsap.to(content.current, { yPercent: -14, opacity: 0, ease: "none", scrollTrigger: trigger });
      gsap.to(beam.current, { yPercent: -18, ease: "none", scrollTrigger: trigger });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={root} className="relative min-h-[100svh] overflow-hidden">
      {/* atmosphere */}
      <div ref={beam} aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute -top-[30%] left-[38%] h-[150%] w-[34rem] -rotate-[24deg] opacity-70 blur-3xl"
          style={{ background: "linear-gradient(180deg, rgba(126,166,255,0.32), rgba(61,123,255,0.07) 55%, transparent 82%)" }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[55%]"
          style={{ background: "radial-gradient(60% 100% at 50% 100%, rgba(61,123,255,0.16), transparent 70%)" }}
        />
      </div>

      {/* 3D neural network */}
      <div ref={net} className="absolute inset-0">
        <NeuralNetwork />
      </div>

      {/* keep copy legible over the network */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(5,6,10,0.94)_0%,rgba(5,6,10,0.7)_45%,transparent_78%)] lg:bg-[linear-gradient(to_right,rgba(5,6,10,0.75)_0%,rgba(5,6,10,0.25)_48%,transparent_75%)]"
      />

      {/* film-frame corner marks */}
      {["left-3 top-3 border-l border-t", "right-3 top-3 border-r border-t", "bottom-3 left-3 border-b border-l", "bottom-3 right-3 border-b border-r"].map((c) => (
        <span key={c} aria-hidden="true" className={`pointer-events-none absolute h-3.5 w-3.5 border-white/25 ${c}`} />
      ))}

      <div
        ref={content}
        className="relative z-10 flex min-h-[100svh] flex-col justify-end px-6 pb-32 pt-36 sm:px-10 sm:pb-28 lg:px-16 lg:pb-24"
      >
        <motion.p
          {...fade(0.3)}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          className="mb-6 text-base text-silver sm:text-lg"
        >
          {profile.name}
        </motion.p>

        <h1 className="max-w-[16ch] text-[clamp(2.6rem,8.2vw,8.4rem)] font-light leading-[0.94] tracking-[-0.045em] sm:max-w-none">
          <MaskText
            lines={hero.lines}
            trigger="ready"
            ready={ready}
            delay={0.35}
            stagger={0.09}
            duration={1.25}
            lineClassNames={["text-snow", "text-silver/55"]}
          />
        </h1>

        <motion.p
          {...fade(1.25)}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          className="mt-8 max-w-[34rem] text-[1.05rem] leading-relaxed text-silver sm:text-lg"
        >
          {hero.subtitle}
        </motion.p>

        <motion.div
          {...fade(1.45)}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <Button arrow onClick={() => scrollTo("#projects")}>
            Explore My Work
          </Button>
          <Button variant="ghost" onClick={() => scrollTo("#contact")}>
            Contact Me
          </Button>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.button
        type="button"
        onClick={() => scrollTo("#about")}
        aria-label="Scroll down to About"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-xs text-mist transition-colors hover:text-snow"
      >
        Scroll
        <span className="relative block h-12 w-px overflow-hidden bg-white/15">
          <span className="cue-dot absolute inset-x-0 top-0 block h-1/3 bg-volt-soft" />
        </span>
      </motion.button>
    </section>
  );
}

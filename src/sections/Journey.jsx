import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "../components/ui/SectionLabel.jsx";
import MaskText from "../components/ui/MaskText.jsx";
import { journey } from "../data/content.js";

gsap.registerPlugin(ScrollTrigger);

export default function Journey() {
  const root = useRef(null);
  const list = useRef(null);
  const fill = useRef(null);

  // the line draws as you scroll; each stop lights up when the line reaches it
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        fill.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: list.current, start: "top 60%", end: "bottom 62%", scrub: true },
        }
      );
      gsap.utils.toArray(".tl-node").forEach((node) => {
        ScrollTrigger.create({
          trigger: node,
          start: "top 62%",
          toggleClass: { targets: node, className: "is-active" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" ref={root} className="relative px-6 py-32 sm:px-10 lg:px-16 lg:py-44">
      <div className="mx-auto max-w-[88rem]">
        <SectionLabel>Journey</SectionLabel>
        <h2 className="mt-10 max-w-[12ch] text-[clamp(2.4rem,6vw,5.6rem)] font-light leading-[1] tracking-[-0.04em] text-snow">
          <MaskText lines={["My journey"]} />
        </h2>

        <ol ref={list} className="relative mt-20 lg:mt-28">
          {/* track + progress */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[0.6rem] top-2 w-px -translate-x-1/2 bg-white/10 md:left-[13rem]"
          >
            <div ref={fill} className="h-full origin-top bg-gradient-to-b from-volt via-volt-soft to-volt/30" />
          </div>

          {journey.map((j) => (
            <li
              key={j.title}
              className="tl-node grid grid-cols-[1.2rem_1fr] gap-x-6 pb-20 last:pb-0 md:grid-cols-[10rem_2rem_1fr] md:gap-x-8"
            >
              <p className="hidden pt-0.5 font-display text-2xl font-light tracking-[-0.02em] text-silver md:block">
                {j.period}
              </p>

              <div className="relative flex justify-center pt-2.5 md:pt-3">
                <span className="tl-dot relative z-10 block h-3 w-3 rounded-full border border-white/30 bg-ink" />
              </div>

              <div>
                <p className="mb-2 text-sm text-volt-soft md:hidden">{j.period}</p>
                <h3 className="max-w-[22ch] text-[clamp(1.6rem,3vw,2.6rem)] font-light leading-[1.1] tracking-[-0.03em] text-snow">
                  {j.title}
                </h3>
                <p className="mt-2 text-silver">{j.place}</p>
                <p className="mt-4 max-w-[46ch] leading-relaxed text-mist">{j.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

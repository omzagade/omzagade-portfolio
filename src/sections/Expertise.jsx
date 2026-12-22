import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CodeXml, Database, ChartColumn, Sparkles, BrainCircuit, Workflow, Blocks, Sheet, Monitor } from "lucide-react";;
import SectionLabel from "../components/ui/SectionLabel.jsx";
import MaskText from "../components/ui/MaskText.jsx";
import SpotlightCard from "../components/ui/SpotlightCard.jsx";
import { skills } from "../data/content.js";

gsap.registerPlugin(ScrollTrigger);

const icons = { CodeXml, Database, ChartColumn, Sparkles, BrainCircuit, Workflow, Blocks, Sheet, Monitor };;

const spanClass = { 1: "lg:col-span-1", 2: "lg:col-span-2" };

export default function Expertise() {
  const root = useRef(null);

  // cards resolve from soft focus as they enter, in batches
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".skill-card");
      gsap.set(cards, { autoAlpha: 0, y: 44, filter: "blur(10px)" });
      ScrollTrigger.batch(cards, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,filter",
          }),
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="expertise" ref={root} className="relative px-6 py-32 sm:px-10 lg:px-16 lg:py-44">
      <div className="mx-auto max-w-[88rem]">
        <SectionLabel>Expertise</SectionLabel>
        <h2 className="mt-10 max-w-[14ch] text-[clamp(2.4rem,6vw,5.6rem)] font-light leading-[1] tracking-[-0.04em] text-snow">
          <MaskText lines={["What I build with"]} />
        </h2>

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {skills.map((s) => {
            const Icon = icons[s.icon];
            return (
              <li key={s.title} className={`skill-card sm:col-span-1 ${spanClass[s.span]}`}>
                <SpotlightCard
                  as="article"
                  className="group relative flex h-full min-h-[17rem] flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.07] bg-graphite/60 p-7 transition-colors duration-500 hover:bg-graphite"
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1}
                    className={`pointer-events-none absolute -bottom-6 -right-4 text-white/[0.035] transition-all duration-700 ease-[var(--ease-cine)] group-hover:-translate-y-2 group-hover:text-volt/[0.12] ${
                      s.span === 2 ? "h-52 w-52" : "h-40 w-40"
                    }`}
                  />

                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-volt-soft transition-colors duration-500 group-hover:border-volt/50 group-hover:text-snow">
                    <span data-anim={s.anim} className="inline-flex">
                      <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                  </span>

                  <div className="relative mt-10">
                    <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-snow">{s.title}</h3>
                    <p className="mt-3 max-w-[36ch] text-[0.95rem] leading-relaxed text-mist">{s.text}</p>
                    <p className="mt-5 text-sm text-silver/70">{s.meta}</p>
                  </div>
                </SpotlightCard>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

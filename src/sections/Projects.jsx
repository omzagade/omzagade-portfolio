import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Play } from "lucide-react";
import SectionLabel from "../components/ui/SectionLabel.jsx";
import MaskText from "../components/ui/MaskText.jsx";
import Button from "../components/ui/Button.jsx";
import Tilt from "../components/ui/Tilt.jsx";
import { GitHubIcon } from "../components/ui/Icons.jsx";
import WorkflowVisual from "../components/visuals/WorkflowVisual.jsx";
import DashboardVisual from "../components/visuals/DashboardVisual.jsx";
import PredictionVisual from "../components/visuals/PredictionVisual.jsx";
import BookingVisual from "../components/visuals/BookingVisual.jsx";
import { projects } from "../data/content.js";

gsap.registerPlugin(ScrollTrigger);

const visuals = {
  workflow: WorkflowVisual,
  dashboard: DashboardVisual,
  prediction: PredictionVisual,
  booking: BookingVisual,
};

/**
 * Opens an external link in a new tab explicitly (used by the AI Business OS buttons).
 * If the browser blocks the new tab, it falls back to this tab so a click never does nothing.
 * Ctrl/Cmd/Shift-click keep the browser's default behaviour.
 */
const openInNewTab = (url) => (e) => {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  const tab = window.open(url, "_blank");
  if (tab) tab.opener = null;
  else window.location.assign(url);
};

export default function Projects() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // parallax on every preview
      gsap.utils.toArray(".project-visual").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: { trigger: el.closest("article"), start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      // cards stack: as the next card slides over, the previous one recedes
      mm.add("(min-width: 768px)", () => {
        const cards = gsap.utils.toArray(".project-inner");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card, {
            scale: 0.93,
            opacity: 0.4,
            ease: "none",
            transformOrigin: "50% 0%",
            scrollTrigger: { trigger: next.closest("article"), start: "top 90%", end: "top 16%", scrub: true },
          });
        });
      });
    }, root);
    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  // A card taller than the screen can't be read while stuck (its buttons sit below the fold),
  // so a `longCard` only keeps the sticky stacking while it fits; otherwise it scrolls normally.
  useLayoutEffect(() => {
    const longCards = [...root.current.querySelectorAll("article[data-long-card]")];
    if (!longCards.length) return undefined;
    const apply = () => {
      let changed = false;
      longCards.forEach((a) => {
        const top = parseFloat(getComputedStyle(a).top) || 88;
        const fits = a.offsetHeight + top + 16 <= window.innerHeight;
        const want = fits ? "" : "static";
        if (a.style.position !== want) {
          a.style.position = want;
          changed = true;
        }
      });
      if (changed) ScrollTrigger.refresh();
    };
    apply();
    const ro = new ResizeObserver(apply);
    longCards.forEach((a) => ro.observe(a));
    window.addEventListener("resize", apply);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", apply);
      longCards.forEach((a) => {
        a.style.position = "";
      });
    };
  }, []);

  return (
    <section id="projects" ref={root} className="relative px-6 py-32 sm:px-10 lg:px-16 lg:py-44">
      <div className="mx-auto max-w-[88rem]">
        <SectionLabel>Projects</SectionLabel>
        <h2 className="mt-10 max-w-[12ch] text-[clamp(2.4rem,6vw,5.6rem)] font-light leading-[1] tracking-[-0.04em] text-snow">
          <MaskText lines={["Selected work"]} />
        </h2>

        <div className="mt-16 lg:mt-24">
          {projects.map((p, i) => {
            const Visual = visuals[p.key];
            const flip = i % 2 === 1;
            return (
              <article
                key={p.key}
                data-long-card={p.longCard ? "" : undefined}
                className="mb-10 md:sticky md:mb-[22vh] md:last:mb-0"
                style={{ top: `calc(5.5rem + ${i * 1.1}rem)` }}
              >
                <div className="project-inner overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-coal shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
                  <div className="grid lg:grid-cols-12">
                    {/* preview */}
                    <div
                      className={`relative flex min-h-[20rem] items-center justify-center overflow-hidden p-6 sm:min-h-[26rem] sm:p-10 lg:col-span-7 lg:min-h-[32rem] ${
                        flip ? "lg:order-2" : ""
                      }`}
                      style={{ background: p.glow }}
                    >
                      <div aria-hidden="true" className="bg-grid absolute inset-0" />
                      <Tilt className="project-visual relative flex w-full justify-center">
                        <Visual />
                      </Tilt>
                      <span className="absolute bottom-4 left-5 text-xs text-mist/70">Illustrative preview</span>
                    </div>

                    {/* copy */}
                    <div className={`flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:p-12 ${flip ? "lg:order-1" : ""}`}>
                      <p className="text-sm text-volt-soft">{p.category}</p>
                      <h3 className="mt-3 text-[clamp(1.8rem,3.2vw,2.9rem)] font-light leading-[1.05] tracking-[-0.03em] text-snow">
                        {p.title}
                      </h3>
                      <p className="mt-5 max-w-[42ch] text-[0.98rem] leading-relaxed text-mist">{p.description}</p>

                      <ul className="mt-6 space-y-2.5">
                        {p.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-3 text-[0.95rem] text-silver">
                            <Check size={16} className="mt-1 shrink-0 text-volt" aria-hidden="true" />
                            {h}
                          </li>
                        ))}
                      </ul>

                      <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies used">
                        {p.tech.map((t) => (
                          <li key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-silver">
                            {t}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-9 flex flex-wrap gap-3">
                        {p.demo && (
                          <Button
                            href={p.demo}
                            size="sm"
                            icon={<Play size={14} fill="currentColor" aria-hidden="true" />}
                            aria-label={`Watch demo: ${p.title} (opens YouTube in a new tab)`}
                            onClick={openInNewTab(p.demo)}
                          >
                            Watch Demo
                          </Button>
                        )}
                        {p.view && (
                          <Button href={p.view} arrow size="sm" aria-label={`View project: ${p.title}`}>
                            View Project
                          </Button>
                        )}
                        {p.github && (
                          <Button
                            href={p.github}
                            variant="ghost"
                            size="sm"
                            icon={<GitHubIcon size={16} />}
                            aria-label={`${p.title} on GitHub`}
                            onClick={p.demo ? openInNewTab(p.github) : undefined}
                          >
                            GitHub
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

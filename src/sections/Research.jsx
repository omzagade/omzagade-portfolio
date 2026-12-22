import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, ExternalLink, Award, FileText } from "lucide-react";

import SectionLabel from "../components/ui/SectionLabel.jsx";
import MaskText from "../components/ui/MaskText.jsx";
import Button from "../components/ui/Button.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function Research() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".research-card",
        { y: 45, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".research-card",
            start: "top 85%",
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="research"
      ref={root}
      className="relative px-6 py-32 sm:px-10 lg:px-16 lg:py-44"
    >
      <div className="mx-auto max-w-[88rem]">
        <SectionLabel>Research & Publications</SectionLabel>

        <h2 className="mt-10 max-w-[14ch] text-[clamp(2.4rem,6vw,5.6rem)] font-light leading-[1] tracking-[-0.04em] text-snow">
          <MaskText lines={["Ideas into research."]} />
        </h2>

        <div className="research-card mt-16 overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-coal p-7 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:p-12 lg:mt-24">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-volt/30 bg-volt/10 px-4 py-1.5 text-xs text-volt-soft">
              Published Research
            </span>

            <span className="text-sm text-mist">
              IJSRET · December 2026
            </span>
          </div>

          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <BookOpen size={30} className="text-volt-soft" />

              <h3 className="mt-6 text-[clamp(1.8rem,3.5vw,3.2rem)] font-light leading-[1.15] tracking-[-0.03em] text-snow">
                Generative AI and Large Language Models: A Comprehensive
                Review of Architectures, Training and Alignment,
                Applications, and Future Challenges
              </h3>

              <p className="mt-6 text-mist leading-relaxed">
                A comprehensive review exploring the architectures,
                training methodologies, alignment techniques,
                applications and future challenges of Generative AI
                and Large Language Models.
              </p>

              <div className="mt-8 space-y-3 text-sm text-silver">
                <p><span className="text-mist">Author:</span> Om Yogesh Zagade</p>
                <p><span className="text-mist">Journal:</span> IJSRET</p>
                <p>
                  <span className="text-mist">DOI:</span>{" "}
                  10.5281/zenodo.24927624
                </p>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <Button
                  href="https://doi.org/10.5281/zenodo.24927624"
                  arrow
                  size="sm"
                >
                  Read Publication
                </Button>

                <Button
                  href="https://ijsret.com/2026/12/07/generative-ai-and-large-language-models-a-comprehensive-review-of-architectures-training-and-alignment-applications-and-future-challenges/"
                  variant="ghost"
                  size="sm"
                  icon={<ExternalLink size={16} />}
                >
                  Journal Page
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-3xl border border-white/[0.07] bg-white/[0.025] p-5 lg:col-span-4">

              <div className="flex items-center gap-3">
                <Award size={26} className="text-volt-soft" />
                <h4 className="text-xl font-light text-snow">
                  Publication Certificate
                </h4>
              </div>

              <a
                href="/certificates/genai-publication-certificate.webp"
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-xl border border-white/10"
              >
                <img
                  src="/certificates/genai-publication-certificate.webp"
                  alt="Generative AI Certificate of Publication"
                  className="block w-full h-auto"
                />
              </a>

              <p className="text-sm leading-relaxed text-mist">
                Official publication certificate for the research paper.
              </p>

              <span className="text-xs text-volt-soft">
                Publication Recognition
              </span>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
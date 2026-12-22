import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import MaskText from "../components/ui/MaskText.jsx";
import Button from "../components/ui/Button.jsx";
import SectionLabel from "../components/ui/SectionLabel.jsx";
import { GitHubIcon, LinkedInIcon } from "../components/ui/Icons.jsx";
import { useSmoothScroll } from "../lib/SmoothScroll.jsx";
import { contact, profile, PLACEHOLDER } from "../data/content.js";

export default function Contact() {
  const { scrollTo } = useSmoothScroll();

  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <Mail size={20} aria-hidden="true" /> },
    { label: "LinkedIn", value: profile.linkedin.label, href: profile.linkedin.href, icon: <LinkedInIcon size={20} /> },
    { label: "GitHub", value: profile.github.label, href: profile.github.href, icon: <GitHubIcon size={20} /> },
  ];

  return (
    <section id="contact" className="relative overflow-hidden px-6 pb-8 pt-32 sm:px-10 lg:px-16 lg:pt-44">
      {/* horizon glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]">
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(70% 90% at 50% 120%, rgba(61,123,255,0.32), rgba(61,123,255,0.06) 55%, transparent 75%)" }}
        />
        <div className="absolute left-1/2 top-[38%] h-[160%] w-[150%] -translate-x-1/2 rounded-[50%] border border-white/[0.07]" />
        <div className="absolute left-1/2 top-[52%] h-[160%] w-[110%] -translate-x-1/2 rounded-[50%] border border-volt-soft/20" />
      </div>

      <div className="relative mx-auto max-w-[88rem]">
        <SectionLabel>Contact</SectionLabel>

        <h2 className="mt-10 max-w-[18ch] text-balance text-[clamp(2.5rem,7.2vw,7rem)] font-light leading-[0.98] tracking-[-0.045em] text-snow">
          <MaskText lines={contact.lines} lineClassNames={["", "text-silver/60"]} stagger={0.08} duration={1.2} />
        </h2>

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="max-w-[28ch] text-lg leading-relaxed text-silver">{contact.text}</p>
            <div className="mt-8">
              <Button href={`mailto:${profile.email}`} arrow>
                Contact Me
              </Button>
            </div>
          </div>

          <ul className="lg:col-span-7 lg:col-start-6">
            {links.map((l) => {
              const isPlaceholder = l.href === PLACEHOLDER;
              return (
                <li key={l.label} className="border-t border-white/10 last:border-b">
                  <a
                    href={l.href}
                    onClick={isPlaceholder ? (e) => e.preventDefault() : undefined}
                    {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                    title={isPlaceholder ? "Placeholder link. Add your URL in src/data/content.js" : undefined}
                    className="group flex items-center gap-5 py-6 transition-colors duration-500 sm:py-7"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-silver transition-colors duration-500 group-hover:border-volt group-hover:bg-volt group-hover:text-white">
                      {l.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm text-mist">{l.label}</span>
                      <span className="block truncate font-display text-xl tracking-[-0.02em] text-snow transition-transform duration-500 ease-[var(--ease-cine)] group-hover:translate-x-1.5 sm:text-2xl">
                        {l.value}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={22}
                      aria-hidden="true"
                      className="shrink-0 text-mist transition-all duration-500 ease-[var(--ease-cine)] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-volt-soft"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <footer className="mt-28 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-mist lg:mt-40">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="group inline-flex items-center gap-2 transition-colors hover:text-snow"
          >
            Back to top
            <ArrowUp size={16} aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-1" />
          </button>
        </footer>
      </div>
    </section>
  );
}

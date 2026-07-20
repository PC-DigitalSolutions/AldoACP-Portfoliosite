import { Reveal, RevealGroup } from "../reveal";
import { Section, SectionHeading } from "../ui";
import { Icon } from "../icons";
import { community } from "@/lib/content";

const accents = {
  cyan: {
    badge: "border-cyan/30 bg-cyan/10 text-cyan",
    role: "text-cyan/90",
    glow: "bg-cyan/15",
    hover: "hover:border-cyan/40",
    check: "text-cyan",
  },
  gold: {
    badge: "border-gold/30 bg-gold/10 text-gold",
    role: "text-gold/90",
    glow: "bg-gold/15",
    hover: "hover:border-gold/40",
    check: "text-gold",
  },
} as const;

export function Community() {
  return (
    <Section id="community" className="scroll-mt-24 py-16 sm:py-24">
      <SectionHeading
        eyebrow="Beyond the Code"
        title={
          <>
            Community &amp; <span className="text-gradient">Leadership</span>
          </>
        }
        intro="Security is a team sport. I build the pipelines that widen the door — mentoring, organizing, and broadcasting so the next generation of Latinx defenders gets in."
      />

      <Reveal>
        <div className="mt-10 overflow-hidden rounded-2xl border border-border shadow-[0_24px_60px_-30px_rgba(56,225,255,0.5)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/latinxs-banner.jpg"
            alt="Latinxs for Cybersecurity"
            width={1800}
            height={446}
            loading="lazy"
            className="h-auto w-full"
          />
        </div>
      </Reveal>

      <RevealGroup className="mt-4 grid gap-4 md:grid-cols-2">
        {community.map((c) => {
          const a = accents[c.accent];
          const Ico = Icon[c.icon as keyof typeof Icon];
          return (
            <Reveal as="div" key={c.org}>
              <div
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/40 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface/70 ${a.hover}`}
              >
                <div className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl ${a.glow}`} />
                <div className="relative flex items-start gap-4">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${a.badge}`}>
                    <Ico className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold tracking-tight">{c.org}</h3>
                    <p className={`mt-0.5 text-sm font-semibold ${a.role}`}>{c.role}</p>
                    <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wide text-muted">{c.scope}</p>
                  </div>
                </div>
                <ul className="relative mt-5 space-y-3">
                  {c.points.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <Icon.check className={`mt-0.5 h-4 w-4 shrink-0 ${a.check}`} />
                      <span className="text-sm leading-relaxed text-muted">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </RevealGroup>
    </Section>
  );
}

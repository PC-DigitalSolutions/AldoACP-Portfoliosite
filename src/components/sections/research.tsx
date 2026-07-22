import Link from "next/link";
import { Reveal, RevealGroup } from "../reveal";
import { Section, SectionHeading } from "../ui";
import { Icon } from "../icons";
import { research } from "@/lib/content";

export function Research() {
  const paper = research[0];
  if (!paper) return null;

  return (
    <Section id="research" className="scroll-mt-24 py-16 sm:py-24">
      <SectionHeading
        eyebrow="Research & Intelligence"
        title={
          <>
            Field-tested <span className="text-gradient">proof</span>
          </>
        }
        intro="Not a demo — a published threat-intelligence field report. Real, documented World Cup attack vectors run through CyberShield's engine, with reproducible, MITRE-mapped results and every external figure attributed."
      />

      <Reveal delay={0.05}>
        <div className="ring-glow relative mt-12 overflow-hidden rounded-3xl border border-cyan/25 bg-gradient-to-br from-surface-2/80 to-surface/40 p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-cyan">
              Field Report
            </span>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold/80">
              {paper.category}
            </p>
          </div>

          <h3 className="mt-4 max-w-3xl text-2xl font-semibold tracking-tight sm:text-3xl">
            {paper.title}
          </h3>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">{paper.dek}</p>

          <RevealGroup className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {paper.stats.map((s) => (
              <Reveal as="div" key={s.label}>
                <div className="rounded-2xl border border-border bg-background/40 p-5 text-center">
                  <div className="text-gradient text-3xl font-bold tracking-tight">{s.metric}</div>
                  <p className="mt-1.5 text-[11px] leading-snug text-muted">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </RevealGroup>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`/research/${paper.slug}`}
              className="group inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-3 text-sm font-semibold tracking-tight text-[#04121a] shadow-[0_14px_40px_-14px_rgba(56,225,255,0.7)] transition-all duration-200 hover:brightness-110"
            >
              Read the field report
              <Icon.arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            {paper.pdfHref && (
              <a
                href={paper.pdfHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-5 py-3 text-sm font-semibold tracking-tight text-foreground transition-all duration-200 hover:border-cyan/60 hover:bg-white/[0.06]"
              >
                <Icon.download className="h-4 w-4" />
                Printable version
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

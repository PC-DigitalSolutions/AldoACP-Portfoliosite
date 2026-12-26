import Link from "next/link";
import { Reveal, RevealGroup } from "../reveal";
import { Section, SectionHeading } from "../ui";
import { Icon } from "../icons";
import { caseStudies } from "@/lib/content";

export function Cases() {
  return (
    <Section id="cases" className="scroll-mt-24 py-16 sm:py-24">
      <SectionHeading
        eyebrow="Proof of Excellence"
        title={
          <>
            Featured <span className="text-gradient">Case Studies</span>
          </>
        }
        intro="One live production platform and an IBM lab AI agent, alongside graduate work from my M.S. in Cybersecurity — spanning multi-agent security engineering, resilient network architecture, HIPAA-grade data platforms, and human-risk programs. Each takes a problem from analysis to a delivered, defensible solution."
      />

      <RevealGroup className="mt-12 grid gap-4 md:grid-cols-2">
        {caseStudies.map((c) => (
          <Reveal as="div" key={c.title}>
            <Link
              href={c.href}
              className="group flex h-full items-start gap-4 rounded-xl border border-border bg-surface/40 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/40 hover:bg-surface/70"
            >
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-cyan">
                <Icon.document className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate text-base font-semibold tracking-tight">{c.title}</h3>
                  {c.status === "live" && (
                    <span className="shrink-0 rounded-full border border-cyan/30 bg-cyan/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-cyan">
                      Live
                    </span>
                  )}
                </div>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wide text-gold/80">{c.tag}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.blurb}</p>
              </div>
              <Icon.arrow className="mt-1 h-4 w-4 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:text-cyan" />
            </Link>
          </Reveal>
        ))}
      </RevealGroup>
    </Section>
  );
}

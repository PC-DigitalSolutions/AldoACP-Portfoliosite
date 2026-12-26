import { Reveal, RevealGroup } from "../reveal";
import { Section, SectionHeading } from "../ui";
import { Icon } from "../icons";
import { mission, agents, sentinel } from "@/lib/content";

export function Universe() {
  return (
    <Section id="universe" className="scroll-mt-24 py-16 sm:py-24">
      <SectionHeading
        eyebrow="The CyberShield Showcase"
        title={
          <>
            The <span className="text-gradient">CyberShield Universe</span>
          </>
        }
        intro="CyberShield AI is a multi-agent defense platform. El Guardián is the routing brain; a squad of specialist agents does the work. Its first mission was protecting fans at the 2026 FIFA World Cup."
      />

      {/* Flagship / first mission — El Guardián */}
      <Reveal>
        <article className="group relative mt-12 overflow-hidden rounded-2xl border border-cyan/25 bg-surface/60 p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan/15 blur-3xl" />
          <div className="relative grid gap-6 md:grid-cols-[auto_1fr] md:items-start">
            <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-border bg-background">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mission.logo}
                alt="CyberShield AI — El Guardián"
                width={64}
                height={64}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </span>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan/90">
                  {mission.eyebrow}
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-cyan">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> Live
                </span>
              </div>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{mission.name}</h3>
              <p className="mt-1 text-sm font-medium text-cyan">{mission.identity}</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{mission.description}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {mission.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border bg-white/[0.02] px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <a
                  href={mission.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-cyan px-4 py-2 text-sm font-semibold text-[#04121a] transition-all hover:brightness-110"
                >
                  Visit Live App <Icon.external className="h-3.5 w-3.5" />
                </a>
                <a
                  href={mission.caseStudyUrl}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-4 py-2 text-sm font-semibold transition-colors hover:bg-white/10"
                >
                  View Case Study <Icon.arrow className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </article>
      </Reveal>

      {/* The squad — four specialist agents */}
      <div className="mt-14">
        <p className="eyebrow text-gold/80">The Squad · Four specialist agents</p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          Each guards one CNS gate. El Guardián decides who takes the field, then merges their calls into one verdict.
        </p>
      </div>

      <RevealGroup className="mt-6 grid gap-4 sm:grid-cols-2">
        {agents.map((agent) => {
          const AgentIcon = Icon[agent.icon as keyof typeof Icon];
          const gold = agent.accent === "gold";
          return (
            <Reveal as="div" key={agent.name}>
              <article
                className={`group flex h-full items-start gap-4 rounded-xl border border-border bg-surface/40 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface/70 ${
                  gold ? "hover:border-gold/40" : "hover:border-cyan/40"
                }`}
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-background ${
                    gold ? "text-gold" : "text-cyan"
                  }`}
                >
                  <AgentIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="truncate text-base font-semibold tracking-tight">{agent.name}</h4>
                    <span className="shrink-0 rounded-full border border-border bg-white/[0.03] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted">
                      {agent.gate}
                    </span>
                  </div>
                  <p className={`mt-0.5 font-mono text-[11px] uppercase tracking-wide ${gold ? "text-gold/80" : "text-cyan/80"}`}>
                    {agent.domain}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{agent.blurb}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </RevealGroup>

      {/* Next build — Sentinel IAM */}
      <Reveal>
        <article className="group relative mt-12 overflow-hidden rounded-2xl border border-gold/25 bg-surface/60 p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/10 blur-3xl" />
          <div className="relative grid gap-6 md:grid-cols-[auto_1fr] md:items-start">
            <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-border bg-background">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sentinel.logo}
                alt="Sentinel IAM"
                width={64}
                height={64}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </span>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-gold/90">
                  {sentinel.eyebrow}
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Lab project
                </span>
              </div>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{sentinel.name}</h3>
              <p className="mt-1 text-sm font-medium text-gold">{sentinel.identity}</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{sentinel.description}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {sentinel.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border bg-white/[0.02] px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <a
                  href={sentinel.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-cyan px-4 py-2 text-sm font-semibold text-[#04121a] transition-all hover:brightness-110"
                >
                  Watch the Demo <Icon.external className="h-3.5 w-3.5" />
                </a>
                <a
                  href={sentinel.caseStudyUrl}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-4 py-2 text-sm font-semibold transition-colors hover:bg-white/10"
                >
                  View Case Study <Icon.arrow className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </article>
      </Reveal>

      <p className="mt-8 text-center text-sm text-muted">
        The roster grows — new specialist agents ship as the CyberShield Universe expands.
      </p>
    </Section>
  );
}

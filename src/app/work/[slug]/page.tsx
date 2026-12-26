import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Section } from "@/components/ui";
import { Icon } from "@/components/icons";
import { Reveal, RevealGroup } from "@/components/reveal";
import { work } from "@/lib/content";

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = work.find((w) => w.slug === slug);
  if (!project) return { title: "Case Study Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.summary,
    },
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = work.find((w) => w.slug === slug);
  if (!project) notFound();

  const isLive = project.status === "live";

  return (
    <>
      <Nav />
      <main className="flex-1 pt-28 sm:pt-32">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <Section className="relative">
          <Reveal>
            <Link
              href="/#cases"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-cyan"
            >
              <Icon.arrow className="h-3.5 w-3.5 rotate-180" />
              All case studies
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <p className="eyebrow text-cyan/80">{project.category}</p>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${
                  isLive
                    ? "border-cyan/30 bg-cyan/10 text-cyan"
                    : "border-gold/30 bg-gold/10 text-gold"
                }`}
              >
                {isLive ? "Live" : "Case Study"}
              </span>
            </div>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-[3.25rem] md:leading-[1.05]">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              {project.summary}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {isLive && project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-3 text-sm font-semibold tracking-tight text-[#04121a] shadow-[0_14px_40px_-14px_rgba(56,225,255,0.7)] transition-all duration-200 hover:brightness-110"
                >
                  View it live
                  <Icon.external className="h-4 w-4" />
                </a>
              )}
              {project.links?.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-3 text-sm font-semibold tracking-tight text-[#04121a] transition-all duration-200 hover:brightness-110"
                >
                  {l.label}
                  <Icon.external className="h-4 w-4" />
                </a>
              ))}
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-5 py-3 text-sm font-semibold tracking-tight text-foreground transition-all duration-200 hover:border-cyan/60 hover:bg-white/[0.06]"
              >
                Start a project like this
                <Icon.arrow className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          {/* Meta strip */}
          <Reveal delay={0.15}>
            <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
              <MetaCell label="Role" value={project.role} />
              <MetaCell label="Timeframe" value={project.timeframe} />
              <MetaCell
                label="Stack & Standards"
                value={project.stack.slice(0, 4).join(" · ")}
              />
            </dl>
          </Reveal>
        </Section>

        {/* ── Challenge ────────────────────────────────────────── */}
        <Section className="py-16 sm:py-20">
          <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <Reveal>
              <div className="md:sticky md:top-28">
                <p className="eyebrow text-gold/80">The Challenge</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Where things stood
                </h2>
                <p className="mt-4 leading-relaxed text-muted">{project.context}</p>
              </div>
            </Reveal>
            <RevealGroup className="space-y-3">
              {project.challenge.map((c) => (
                <Reveal as="div" key={c}>
                  <div className="flex items-start gap-3 rounded-xl border border-border bg-surface/40 p-4">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-danger/30 bg-danger/10 text-danger">
                      <span className="h-1.5 w-1.5 rounded-full bg-danger" />
                    </span>
                    <p className="text-sm leading-relaxed text-foreground/90">{c}</p>
                  </div>
                </Reveal>
              ))}
            </RevealGroup>
          </div>
        </Section>

        {/* ── Approach ─────────────────────────────────────────── */}
        <Section className="py-16 sm:py-20">
          <Reveal>
            <p className="eyebrow text-cyan/80">The Approach</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              From analysis to a delivered <span className="text-gradient">solution</span>
            </h2>
          </Reveal>
          <RevealGroup className="mt-10 grid gap-4 md:grid-cols-2">
            {project.approach.map((step, i) => (
              <Reveal as="div" key={step.title}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-surface/40 p-6 transition-colors duration-300 hover:border-cyan/40">
                  <span className="font-mono text-sm text-cyan/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.detail}</p>
                </div>
              </Reveal>
            ))}
          </RevealGroup>
        </Section>

        {/* ── Outcome ──────────────────────────────────────────── */}
        <Section className="py-16 sm:py-20">
          <Reveal>
            <p className="eyebrow text-gold/80">The Outcome</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              What it delivered
            </h2>
          </Reveal>

          <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.outcomes.map((o) => (
              <Reveal as="div" key={o.label}>
                <div className="rounded-2xl border border-border bg-gradient-to-b from-surface-2/60 to-surface/30 p-6 text-center">
                  <div className="text-gradient text-3xl font-bold tracking-tight sm:text-4xl">
                    {o.metric}
                  </div>
                  <p className="mt-2 text-xs leading-snug text-muted">{o.label}</p>
                </div>
              </Reveal>
            ))}
          </RevealGroup>

          <RevealGroup className="mt-8 grid gap-3 sm:grid-cols-2">
            {project.highlights.map((h) => (
              <Reveal as="div" key={h}>
                <div className="flex items-start gap-3 rounded-xl border border-border bg-surface/30 p-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-cyan/30 bg-cyan/10 text-cyan">
                    <Icon.check className="h-3.5 w-3.5" />
                  </span>
                  <p className="text-sm leading-relaxed text-foreground/90">{h}</p>
                </div>
              </Reveal>
            ))}
          </RevealGroup>

          {/* Stack chips */}
          <Reveal>
            <div className="mt-10">
              <p className="eyebrow text-muted">Stack &amp; Standards</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-border bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {project.note && (
            <Reveal>
              <p className="mt-8 max-w-2xl text-xs leading-relaxed text-muted/70">
                {project.note}
              </p>
            </Reveal>
          )}
        </Section>

        {/* ── CTA ──────────────────────────────────────────────── */}
        <Section className="py-16 sm:py-20">
          <Reveal>
            <div className="ring-glow relative overflow-hidden rounded-3xl border border-cyan/20 bg-gradient-to-br from-surface-2/80 to-surface/40 px-6 py-12 text-center sm:px-12">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Have a problem that looks like this?
              </h2>
              <p className="mx-auto mt-3 max-w-xl leading-relaxed text-muted">
                I take security, network, and data problems from analysis to a
                delivered, defensible solution. Let&apos;s talk about yours.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-3 text-sm font-semibold tracking-tight text-[#04121a] shadow-[0_14px_40px_-14px_rgba(56,225,255,0.7)] transition-all duration-200 hover:brightness-110"
                >
                  Get in touch
                  <Icon.arrow className="h-4 w-4" />
                </a>
                <Link
                  href="/#cases"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-5 py-3 text-sm font-semibold tracking-tight text-foreground transition-all duration-200 hover:border-cyan/60 hover:bg-white/[0.06]"
                >
                  See more work
                </Link>
              </div>
            </div>
          </Reveal>
        </Section>
      </main>
      <Footer />
    </>
  );
}

function MetaCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-background px-5 py-4">
      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        {label}
      </dt>
      <dd className="mt-1.5 text-sm font-medium leading-snug text-foreground/90">
        {value}
      </dd>
    </div>
  );
}

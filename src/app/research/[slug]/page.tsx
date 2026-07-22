import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Section } from "@/components/ui";
import { Icon } from "@/components/icons";
import { Reveal, RevealGroup } from "@/components/reveal";
import { research, type ThreatVector } from "@/lib/content";

export function generateStaticParams() {
  return research.map((r) => ({ slug: r.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const paper = research.find((r) => r.slug === slug);
  if (!paper) return { title: "Field Report Not Found" };
  return {
    title: `${paper.title} — Field Report`,
    description: paper.dek,
    openGraph: {
      title: `${paper.title} — Field Report`,
      description: paper.dek,
      type: "article",
    },
  };
}

const sevClass: Record<ThreatVector["severity"], string> = {
  Critical: "border-danger/40 bg-danger/10 text-danger",
  High: "border-gold/40 bg-gold/10 text-gold",
  Medium: "border-cyan/40 bg-cyan/10 text-cyan",
  "—": "border-border bg-white/[0.03] text-muted",
};

export default async function ResearchPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const paper = research.find((r) => r.slug === slug);
  if (!paper) notFound();

  return (
    <>
      <Nav />
      <main className="flex-1 pt-28 sm:pt-32">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <Section className="relative">
          <Reveal>
            <Link
              href="/#research"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-cyan"
            >
              <Icon.arrow className="h-3.5 w-3.5 rotate-180" />
              Research &amp; Intelligence
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <p className="eyebrow text-cyan/80">{paper.category}</p>
              <span className="rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-cyan">
                Field Report
              </span>
            </div>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-[3.25rem] md:leading-[1.05]">
              {paper.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">{paper.dek}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {paper.liveUrl && (
                <a
                  href={paper.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-3 text-sm font-semibold tracking-tight text-[#04121a] shadow-[0_14px_40px_-14px_rgba(56,225,255,0.7)] transition-all duration-200 hover:brightness-110"
                >
                  View El Guardián live
                  <Icon.external className="h-4 w-4" />
                </a>
              )}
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
          </Reveal>

          {/* Meta strip */}
          <Reveal delay={0.15}>
            <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
              <MetaCell label="Author" value={paper.author} />
              <MetaCell label="Published" value={paper.date} />
              <MetaCell label="Classification" value={paper.classification} />
            </dl>
          </Reveal>
        </Section>

        {/* ── Headline results ─────────────────────────────────── */}
        <Section className="py-16 sm:py-20">
          <Reveal>
            <p className="eyebrow text-gold/80">The Result</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Reproducible proof, <span className="text-gradient">not claims</span>
            </h2>
          </Reveal>
          <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {paper.stats.map((s) => (
              <Reveal as="div" key={s.label}>
                <div className="rounded-2xl border border-border bg-gradient-to-b from-surface-2/60 to-surface/30 p-6 text-center">
                  <div className="text-gradient text-3xl font-bold tracking-tight sm:text-4xl">
                    {s.metric}
                  </div>
                  <p className="mt-2 text-xs leading-snug text-muted">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </RevealGroup>

          <RevealGroup className="mt-8 grid gap-3 sm:grid-cols-2">
            {paper.findings.map((f) => (
              <Reveal as="div" key={f}>
                <div className="flex items-start gap-3 rounded-xl border border-border bg-surface/30 p-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-cyan/30 bg-cyan/10 text-cyan">
                    <Icon.check className="h-3.5 w-3.5" />
                  </span>
                  <p className="text-sm leading-relaxed text-foreground/90">{f}</p>
                </div>
              </Reveal>
            ))}
          </RevealGroup>
        </Section>

        {/* ── The landscape ────────────────────────────────────── */}
        <Section className="py-16 sm:py-20">
          <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <Reveal>
              <div className="md:sticky md:top-28">
                <p className="eyebrow text-cyan/80">The Landscape</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  The fan was the attack surface
                </h2>
                <p className="mt-4 leading-relaxed text-muted">
                  The 2026 tournament produced the largest fan-directed cybercrime surge yet measured — industrial malicious infrastructure, professional fraud operations, an AI-disinformation wave, and state-nexus activity at the edges. The volume wasn&apos;t in the stadium network; it was in ticketing, streaming, and social reaction, where the least-protected users live.
                </p>
              </div>
            </Reveal>
            <RevealGroup className="space-y-3">
              {[
                ["Industrial infrastructure", "Check Point recorded 9,741 fraudulent World Cup domains in April 2026 alone — 5× the Qatar 2022 peak."],
                ["A professional operation", "Group-IB's GHOST STADIUM ran 300+ pixel-perfect FIFA clones with a replicated SSO flow across 11 languages."],
                ["Federal warning", "The FBI's IC3 issued PSA260527, listing dozens of spoofed FIFA domains harvesting PII and payment data."],
                ["State-nexus at the edge", "CISA confirmed Iranian-affiliated activity (AA26-097A) against event-adjacent critical infrastructure."],
              ].map(([t, d]) => (
                <Reveal as="div" key={t}>
                  <div className="rounded-xl border border-border bg-surface/40 p-4">
                    <p className="text-sm font-semibold tracking-tight text-foreground">{t}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{d}</p>
                  </div>
                </Reveal>
              ))}
            </RevealGroup>
          </div>
        </Section>

        {/* ── Directed triage table ────────────────────────────── */}
        <Section className="py-16 sm:py-20">
          <Reveal>
            <p className="eyebrow text-gold/80">Platform Performance</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Documented vectors, run through the <span className="text-gradient">engine</span>
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">
              Each signal represents a real, vendor-attributed World Cup attack vector, routed through CyberShield&apos;s CNS. The engine returned a structured Unified Threat Report for every one — with MITRE ATT&amp;CK references and automatic human-in-the-loop escalation on multi-domain events.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-10 overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[720px] border-collapse text-sm">
                <thead>
                  <tr className="bg-surface-2/60 text-left">
                    <Th>#</Th>
                    <Th>Documented vector (source)</Th>
                    <Th>Gates</Th>
                    <Th>Primary agent</Th>
                    <Th>Severity</Th>
                    <Th>Esc.</Th>
                    <Th>MITRE</Th>
                  </tr>
                </thead>
                <tbody>
                  {paper.vectors.map((v) => (
                    <tr key={v.id} className="border-t border-border align-top">
                      <Td className="font-mono text-muted">{v.id}</Td>
                      <Td>
                        <span className="text-foreground/90">{v.vector}</span>
                        <span className="mt-0.5 block font-mono text-[11px] italic text-muted">{v.source}</span>
                      </Td>
                      <Td className="font-mono text-xs text-muted">{v.gates}</Td>
                      <Td className="text-foreground/80">{v.primary}</Td>
                      <Td>
                        <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${sevClass[v.severity]}`}>
                          {v.severity === "—" ? "cleared" : v.severity}
                        </span>
                      </Td>
                      <Td>
                        {v.escalated ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan">
                            <Icon.check className="h-3.5 w-3.5" /> HITL
                          </span>
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </Td>
                      <Td className="font-mono text-xs text-gold/80">{v.mitre}</Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* Arbiter + limitation callouts */}
          <RevealGroup className="mt-8 grid gap-4 md:grid-cols-2">
            <Reveal as="div">
              <div className="h-full rounded-2xl border border-cyan/20 bg-cyan/[0.04] p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan/80">The arbiter under conflict</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                  A deepfaked official promoting a fake giveaway tripped both the scam gate (A) and the synthetic-media gate (C). The Primary Arbiter applied <span className="font-semibold text-cyan">C &gt; A</span>, promoted the synthetic-media verdict to <span className="font-semibold">Critical</span>, and escalated to human review — rather than letting the common &ldquo;scam&rdquo; label bury the more dangerous disinformation call. <span className="font-mono text-xs text-muted">(Report CS-IV-9D05BD23)</span>
                </p>
              </div>
            </Reveal>
            <Reveal as="div">
              <div className="h-full rounded-2xl border border-gold/20 bg-gold/[0.04] p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold/80">A limitation, documented not hidden</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                  On the <span className="font-mono text-xs">jobs-fifa.com</span> PII-harvest signal, the compliance gate returned <span className="font-mono text-xs">COMPLIANT</span> — its logic keys on breach language, and a site <em>proactively collecting</em> passports doesn&apos;t match. The scam gate still caught and escalated it, but the gap is real, and it&apos;s the direct driver of the semantic-gating roadmap item. Reproducible results include the misses.
                </p>
              </div>
            </Reveal>
          </RevealGroup>
        </Section>

        {/* ── Community loop ───────────────────────────────────── */}
        <Section className="py-16 sm:py-20">
          <Reveal>
            <div className="rounded-3xl border border-border bg-gradient-to-br from-surface-2/60 to-surface/30 p-8 sm:p-10">
              <p className="eyebrow text-cyan/80">Built with the community</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Users are the training set
              </h2>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted">
                CyberShield&apos;s Community Scam Wall turns every reported scam into shared defense: submissions are PII-scrubbed on ingest, stored only under explicit consent, and matched against future conversations — surfacing a <span className="font-mono text-xs text-cyan">COMMUNITY INTEL ×N</span> corroboration badge when the community has seen a pattern before. Every victim who speaks up measurably protects the next. The platform was built and stress-tested in partnership with the <span className="font-semibold text-foreground">Raíces Cyber Organization</span> (501(c)(3)) and <span className="font-semibold text-foreground">Latinxs for Cybersecurity</span> — which keeps the analysis anchored to what real users actually encountered, not a lab abstraction.
              </p>
            </div>
          </Reveal>
        </Section>

        {/* ── References ───────────────────────────────────────── */}
        <Section className="py-16 sm:py-20">
          <Reveal>
            <p className="eyebrow text-muted">Sources</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Every external figure, attributed
            </h2>
          </Reveal>
          <RevealGroup className="mt-8 grid gap-3 md:grid-cols-2">
            {paper.references.map((ref) => {
              const inner = (
                <div className="flex h-full items-start gap-3 rounded-xl border border-border bg-surface/30 p-4 transition-colors duration-300 hover:border-cyan/40">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-cyan">
                    <Icon.document className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold tracking-tight text-foreground">{ref.org}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted">{ref.title}</p>
                  </div>
                  {ref.url && <Icon.external className="ml-auto mt-1 h-3.5 w-3.5 shrink-0 text-muted" />}
                </div>
              );
              return (
                <Reveal as="div" key={ref.org + ref.title}>
                  {ref.url ? (
                    <a href={ref.url} target="_blank" rel="noopener noreferrer" className="block">
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </Reveal>
              );
            })}
          </RevealGroup>

          <Reveal>
            <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted/70">{paper.note}</p>
          </Reveal>
        </Section>

        {/* ── CTA ──────────────────────────────────────────────── */}
        <Section className="py-16 sm:py-20">
          <Reveal>
            <div className="ring-glow relative overflow-hidden rounded-3xl border border-cyan/20 bg-gradient-to-br from-surface-2/80 to-surface/40 px-6 py-12 text-center sm:px-12">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Want intelligence like this for your event or product?
              </h2>
              <p className="mx-auto mt-3 max-w-xl leading-relaxed text-muted">
                I build defensible, reproducible security systems — from the threat model to the deployed platform. Let&apos;s talk about yours.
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
                  href="/work/el-guardian"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-5 py-3 text-sm font-semibold tracking-tight text-foreground transition-all duration-200 hover:border-cyan/60 hover:bg-white/[0.06]"
                >
                  See the El Guardián case study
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
      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{label}</dt>
      <dd className="mt-1.5 text-sm font-medium leading-snug text-foreground/90">{value}</dd>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
      {children}
    </th>
  );
}

function Td({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-4 py-3 ${className}`}>{children}</td>;
}

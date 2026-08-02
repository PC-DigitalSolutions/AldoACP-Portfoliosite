import { Reveal } from "../reveal";
import { Section, CTA } from "../ui";
import { Icon } from "../icons";
import { profile } from "@/lib/content";

const pillars = [
  { title: "Security done right", body: "Routing, conflict resolution, human-in-the-loop, cost-aware pipelines." },
  { title: "Access", body: "The people who most need protection are the ones enterprise security never spoke to. My work does." },
  { title: "Community", body: "Built with a community, and stronger because of it." },
];

export function About() {
  return (
    <Section id="about" className="scroll-mt-24 py-16 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/50 p-8">
            <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-blue/15 blur-3xl" />
            <div className="relative mb-6 flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/aldo-headshot.jpg"
                alt="Aldo Chernes-Pineda"
                width={176}
                height={176}
                loading="lazy"
                className="h-36 w-36 shrink-0 rounded-2xl border border-cyan/30 object-cover shadow-[0_18px_50px_-18px_rgba(56,225,255,0.75)] sm:h-40 sm:w-40"
              />
              <div>
                <p className="text-lg font-semibold tracking-tight">Aldo Chernes-Pineda</p>
                <p className="mt-0.5 text-sm text-muted">Cybersecurity &amp; IAM · Financial Services · New Jersey</p>
              </div>
            </div>
            <p className="eyebrow text-cyan/80">The Legend Begins</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Who I Am</h2>
            <div className="mt-6 space-y-4">
              {pillars.map((p) => (
                <div key={p.title} className="flex gap-3">
                  <Icon.bolt className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <p className="text-sm leading-relaxed text-muted">
                    <span className="font-semibold text-foreground">{p.title}.</span> {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            <p className="text-lg leading-relaxed text-muted sm:text-xl">
              I&apos;m Aldo — a{" "}
              <span className="text-foreground">cybersecurity engineer from New Jersey</span> with a
              passion for building intelligent protection systems, designing digital identities, and
              creating tools that make people safer online. Founder of{" "}
              <span className="text-foreground">PC Digital Solutions</span> and creator of the{" "}
              <span className="text-gradient">CyberShield Universe</span>.
            </p>
            <p className="mt-5 leading-relaxed text-muted">
              The founder chapter is built on a longer one. For{" "}
              <span className="text-foreground">16+ years in financial services</span>, I worked in
              identity and access management, technology risk, and security operations at
              institutions including{" "}
              <span className="text-foreground">Santander, Valley, and M&amp;T Bank</span> — the world
              where least-privilege access, governance, and audit-ready controls aren&apos;t
              buzzwords but daily discipline. I hold an{" "}
              <span className="text-foreground">M.S. in Information Technology, Cybersecurity</span>{" "}
              from SNHU. That background is exactly why CyberShield is engineered the way it is.
            </p>
            <p className="mt-5 leading-relaxed text-muted">
              My flagship, CyberShield AI, is where three things I care about intersect: security
              engineering done right, access for the people enterprise tools ignore, and community
              defense that turns users into defenders on the wall. It&apos;s the beginning of a
              digital legacy — elite, human-centered security solutions.
            </p>
            <div className="mt-8">
              <CTA href={profile.linkedin} variant="ghost" external>
                Read My Story on LinkedIn
                <Icon.arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </CTA>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

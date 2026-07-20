import { Reveal } from "../reveal";
import { profile } from "@/lib/content";

export function Signature() {
  return (
    <section className="relative py-16 sm:py-20">
      {/* divider glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-cyan/40 to-transparent" />
      <div className="mx-auto w-full max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow text-cyan/80">The Founder Energy</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 text-balance text-2xl font-medium leading-snug tracking-tight sm:text-3xl md:text-[2.4rem] md:leading-[1.2]">
            I create <span className="text-gradient">digital guardians</span> that protect
            people, empower businesses, and push{" "}
            <span className="text-gradient-gold">cybersecurity forward</span>.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.24em] text-muted">
            — {profile.name}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

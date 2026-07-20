import { Reveal } from "../reveal";
import { Section } from "../ui";
import { Icon } from "../icons";
import { profile } from "@/lib/content";

export function Contact() {
  return (
    <Section id="contact" className="scroll-mt-24 py-16 sm:py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-cyan/20 bg-gradient-to-br from-surface-2 to-surface px-6 py-14 text-center sm:px-12">
          {/* ambient */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan/15 blur-3xl" />
          <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-md bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />

          <p className="eyebrow text-cyan/80">Let&apos;s Build Something</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Let&apos;s <span className="text-gradient">Connect</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted">
            Whether you&apos;re looking for collaboration, product insights, or cybersecurity
            expertise — I&apos;m open to opportunities.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-3 text-sm font-semibold text-[#04121a] shadow-[0_14px_40px_-14px_rgba(56,225,255,0.7)] transition-all hover:brightness-110"
            >
              <Icon.mail className="h-4 w-4" /> Email
            </a>
            <a
              href={profile.phoneHref}
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-5 py-3 text-sm font-semibold transition-colors hover:border-cyan/50 hover:bg-white/[0.06]"
            >
              <Icon.phone className="h-4 w-4" /> {profile.phone}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-5 py-3 text-sm font-semibold transition-colors hover:border-cyan/50 hover:bg-white/[0.06]"
            >
              <Icon.linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-5 py-3 text-sm font-semibold transition-colors hover:border-cyan/50 hover:bg-white/[0.06]"
            >
              <Icon.github className="h-4 w-4" /> GitHub
            </a>
            <a
              href={`mailto:${profile.email}?subject=Business%20Inquiry%20—%20PC%20Digital%20Solutions`}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-5 py-3 text-sm font-semibold text-gold transition-colors hover:bg-gold/20"
            >
              <Icon.bolt className="h-4 w-4" /> Business Inquiries
            </a>
          </div>

          <p className="mt-6 text-sm text-muted">
            Prefer email? Reach me at{" "}
            <a href={`mailto:${profile.email}`} className="text-cyan/90 underline-offset-4 hover:underline">
              {profile.email}
            </a>{" "}
            or{" "}
            <a href={`mailto:${profile.emailAlt}`} className="text-cyan/90 underline-offset-4 hover:underline">
              {profile.emailAlt}
            </a>
            .
          </p>

          <p className="mt-6 font-mono text-xs uppercase tracking-[0.24em] text-muted">
            {profile.location} · Available worldwide
          </p>
        </div>
      </Reveal>
    </Section>
  );
}

import Link from "next/link";
import { Icon } from "./icons";
import { nav, profile } from "@/lib/content";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/pc-mark.jpg"
              alt="PC Digital Solutions"
              width={48}
              height={48}
              loading="lazy"
              className="h-12 w-12 rounded-full border border-border object-cover"
            />
            <span className="flex flex-col leading-none">
              <span className="text-sm font-bold tracking-tight">PC Digital Solutions</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                by acp
              </span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Digital guardians that protect people, empower businesses, and push
            cybersecurity forward.
          </p>
        </div>

        <div>
          <p className="eyebrow text-muted">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted transition-colors hover:text-cyan">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-muted">Connect</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-muted transition-colors hover:text-cyan">
                <Icon.mail className="h-4 w-4" /> Email
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.emailAlt}`} className="inline-flex items-center gap-2 text-muted transition-colors hover:text-cyan">
                <Icon.mail className="h-4 w-4" /> Email (alt)
              </a>
            </li>
            <li>
              <a href={profile.phoneHref} className="inline-flex items-center gap-2 text-muted transition-colors hover:text-cyan">
                <Icon.phone className="h-4 w-4" /> {profile.phone}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted transition-colors hover:text-cyan">
                <Icon.linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted transition-colors hover:text-cyan">
                <Icon.github className="h-4 w-4" /> GitHub
              </a>
            </li>
            <li>
              <a href={profile.resumeHref} className="inline-flex items-center gap-2 text-muted transition-colors hover:text-cyan">
                <Icon.download className="h-4 w-4" /> Resume
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-muted sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} PC Digital Solutions. Built by {profile.name}.</p>
          <p className="font-mono uppercase tracking-[0.2em]">Strength · Vigilance · Intelligence</p>
        </div>
      </div>
    </footer>
  );
}

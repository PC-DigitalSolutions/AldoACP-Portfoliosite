import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const Icon = {
  shield: (p: IconProps) => (
    <svg {...base} {...p}><path d="M12 3 5 6v6c0 4 3 6.5 7 9 4-2.5 7-5 7-9V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></svg>
  ),
  brain: (p: IconProps) => (
    <svg {...base} {...p}><path d="M12 5a3 3 0 0 0-6 .5A3 3 0 0 0 5 11a3 3 0 0 0 2 5 3 3 0 0 0 5 1V5Z" /><path d="M12 5a3 3 0 0 1 6 .5A3 3 0 0 1 19 11a3 3 0 0 1-2 5 3 3 0 0 1-5 1V5Z" /></svg>
  ),
  server: (p: IconProps) => (
    <svg {...base} {...p}><rect x="3" y="4" width="18" height="6" rx="2" /><rect x="3" y="14" width="18" height="6" rx="2" /><path d="M7 7h.01M7 17h.01" /></svg>
  ),
  blocks: (p: IconProps) => (
    <svg {...base} {...p}><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></svg>
  ),
  gauge: (p: IconProps) => (
    <svg {...base} {...p}><path d="M12 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /><path d="m13.4 10.6 3.1-3.1" /><path d="M4.2 17a9 9 0 1 1 15.6 0" /></svg>
  ),
  sparkle: (p: IconProps) => (
    <svg {...base} {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><path d="M12 8.5 13.5 12 12 15.5 10.5 12 12 8.5Z" /></svg>
  ),
  cloud: (p: IconProps) => (
    <svg {...base} {...p}><path d="M7 18a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 9.5a3.5 3.5 0 0 1-.5 8.5H7Z" /></svg>
  ),
  radar: (p: IconProps) => (
    <svg {...base} {...p}><path d="M12 4a8 8 0 1 0 8 8" /><path d="M12 12 19 5" /><path d="M12 12a4 4 0 1 0 4 4" /></svg>
  ),
  arrow: (p: IconProps) => (
    <svg {...base} {...p}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
  ),
  external: (p: IconProps) => (
    <svg {...base} {...p}><path d="M14 4h6v6" /><path d="M20 4 10 14" /><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" /></svg>
  ),
  mail: (p: IconProps) => (
    <svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
  ),
  phone: (p: IconProps) => (
    <svg {...base} {...p}><path d="M4.5 5.5a1.5 1.5 0 0 1 1.5-1.5h2.1a1 1 0 0 1 1 .76l.7 3a1 1 0 0 1-.29.95l-1.4 1.36a12 12 0 0 0 4.86 4.86l1.36-1.4a1 1 0 0 1 .95-.29l3 .7a1 1 0 0 1 .76 1V19a1.5 1.5 0 0 1-1.5 1.5A15.5 15.5 0 0 1 4.5 5.5Z" /></svg>
  ),
  linkedin: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M6.94 5A1.94 1.94 0 1 1 3.06 5a1.94 1.94 0 0 1 3.88 0ZM3.4 8.4h3.1V21H3.4V8.4Zm5.06 0h2.97v1.72h.04c.41-.78 1.42-1.6 2.93-1.6 3.13 0 3.71 2.06 3.71 4.74V21h-3.1v-5.35c0-1.28-.02-2.92-1.78-2.92-1.78 0-2.05 1.39-2.05 2.83V21H8.46V8.4Z" /></svg>
  ),
  github: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" /></svg>
  ),
  download: (p: IconProps) => (
    <svg {...base} {...p}><path d="M12 3v12" /><path d="m7 11 5 5 5-5" /><path d="M5 21h14" /></svg>
  ),
  document: (p: IconProps) => (
    <svg {...base} {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" /><path d="M14 3v5h5" /></svg>
  ),
  bolt: (p: IconProps) => (
    <svg {...base} {...p}><path d="M13 3 4 14h7l-1 7 9-11h-7l1-7Z" /></svg>
  ),
  users: (p: IconProps) => (
    <svg {...base} {...p}><path d="M16 19v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 19v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13A4 4 0 0 1 16 11" /></svg>
  ),
  check: (p: IconProps) => (
    <svg {...base} {...p}><path d="m5 12 4 4 10-10" /></svg>
  ),
};

/** PC Digital Solutions brand mark — a clean guardian shield with a protection check. */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="pcz-shield" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38e1ff" />
          <stop offset="1" stopColor="#4f8bff" />
        </linearGradient>
      </defs>
      <path
        d="M24 3.5 8.5 9V22c0 9.6 6.6 15 15.5 19.5C32.9 37 39.5 31.6 39.5 22V9L24 3.5Z"
        fill="url(#pcz-shield)"
        fillOpacity="0.12"
        stroke="url(#pcz-shield)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="m16.5 23.5 5.2 5.2L31.5 17.5"
        stroke="url(#pcz-shield)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

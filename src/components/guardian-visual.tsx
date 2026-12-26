/** Cinematic guardian mark — orbiting rings around CyberShield's first mission. */
export function GuardianVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[380px] select-none">
      {/* soft aura */}
      <div className="absolute inset-0 rounded-full bg-cyan/20 blur-[70px]" />

      {/* orbit rings */}
      <div className="animate-spin-slow absolute inset-0 rounded-full border border-cyan/20">
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_12px_2px_rgba(56,225,255,0.8)]" />
      </div>
      <div className="animate-spin-slower absolute inset-6 rounded-full border border-blue/20">
        <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-gold shadow-[0_0_10px_2px_rgba(246,189,74,0.8)]" />
      </div>
      <div className="animate-pulse-ring absolute inset-12 rounded-full border border-cyan/15" />

      {/* dashed compass ring */}
      <div className="animate-spin-slow absolute inset-2 rounded-full border border-dashed border-white/10" />

      {/* core — the founder */}
      <div className="animate-float absolute inset-[20%] flex items-center justify-center">
        <div className="ring-glow relative flex h-full w-full items-center justify-center overflow-hidden rounded-[26%] border border-cyan/30 bg-gradient-to-br from-surface-2 to-background">
          {/* scan sweep */}
          <div className="animate-scan absolute inset-x-0 top-0 z-10 h-1/2 bg-gradient-to-b from-cyan/25 to-transparent" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/aldo-headshot.jpg"
            alt="Aldo Chernes-Pineda"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>

      {/* mission badge */}
      <div className="absolute -bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/40 bg-background/90 px-4 py-1.5 shadow-[0_10px_30px_-12px_rgba(246,189,74,0.6)] backdrop-blur">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
          First Mission · FIFA World Cup 2026
        </span>
      </div>

      {/* corner ticks */}
      {["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"].map((pos) => (
        <span key={pos} className={`absolute ${pos} h-4 w-4 border-cyan/40 ${
          pos.includes("top") ? "border-t-2" : "border-b-2"
        } ${pos.includes("left") ? "border-l-2" : "border-r-2"}`} />
      ))}
    </div>
  );
}

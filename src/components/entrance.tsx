/* eslint-disable @next/next/no-img-element */
"use client";

import { useCallback, useEffect, useState } from "react";
import { Icon } from "./icons";
import { profile, mission } from "@/lib/content";

const BOARD = "/brand/PCDigitalHeroes.png";

type Accent = "cyan" | "gold";

type Mark = {
  key: string;
  label: string;
  sub: string;
  href: string;
  external?: boolean;
  accent: Accent;
  radius: string;
  labelSide: "top" | "bottom";
  // Hotspot box, as % of the board image.
  box: { left: string; top: string; width: string; height: string };
};

// Clickable emblems mapped onto the brand board (percentages of the image).
const marks: Mark[] = [
  {
    key: "cyber",
    label: "CyberShield AI",
    sub: "El Guardián · Multi-agent defense",
    href: "#universe",
    accent: "cyan",
    radius: "16%",
    labelSide: "bottom",
    box: { left: "5%", top: "8%", width: "24%", height: "38%" },
  },
  {
    key: "pc",
    label: "PC Digital Solutions",
    sub: "House brand · Enter the site",
    href: "#top",
    accent: "gold",
    radius: "50%",
    labelSide: "bottom",
    box: { left: "37%", top: "12%", width: "28%", height: "41%" },
  },
  {
    key: "guardian",
    label: "El Guardián",
    sub: "Live threat engine",
    href: mission.liveUrl,
    external: true,
    accent: "cyan",
    radius: "14%",
    labelSide: "bottom",
    box: { left: "73.5%", top: "10%", width: "18%", height: "34%" },
  },
  {
    key: "latinxs",
    label: "Latinxs for Cybersecurity",
    sub: "Community hub",
    href: "#community",
    accent: "gold",
    radius: "16%",
    labelSide: "top",
    box: { left: "5%", top: "53%", width: "24%", height: "34%" },
  },
  {
    key: "suite",
    label: "Identity Suite",
    sub: "Selected work & case studies",
    href: "#cases",
    accent: "cyan",
    radius: "50%",
    labelSide: "top",
    box: { left: "84.5%", top: "71%", width: "13%", height: "19%" },
  },
];

const capAccent: Record<Accent, string> = {
  cyan: "text-cyan",
  gold: "text-gold",
};

const ringAccent: Record<Accent, string> = {
  cyan: "group-hover:ring-cyan/70 group-hover:bg-cyan/10 group-hover:shadow-[0_0_50px_-4px_rgba(56,225,255,0.6)]",
  gold: "group-hover:ring-gold/70 group-hover:bg-gold/10 group-hover:shadow-[0_0_50px_-4px_rgba(246,189,74,0.55)]",
};

// Scroll to a target section and re-assert the jump over ~2s (below-fold images
// lazy-load and push sections down after the first jump). block:"start" always
// aligns the element to the top; "instant" is required because the site sets
// html { scroll-behavior: smooth } — "auto" would animate and each repeat would
// cancel the last. Aborts the moment the user scrolls themselves.
function scrollToTargetWhenStable(href: string) {
  const isSection = href.startsWith("#") && href !== "#top";
  const el = isSection ? (document.querySelector(href) as HTMLElement | null) : null;
  if (isSection && !el) return;

  let aborted = false;
  const cleanup = () => {
    window.removeEventListener("wheel", abort);
    window.removeEventListener("touchmove", abort);
  };
  const abort = () => {
    aborted = true;
    cleanup();
  };
  window.addEventListener("wheel", abort, { passive: true });
  window.addEventListener("touchmove", abort, { passive: true });

  const jump = () => {
    if (aborted) return;
    if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  };

  jump();
  [120, 300, 550, 900, 1400, 2000].forEach((t) => window.setTimeout(jump, t));
  window.setTimeout(cleanup, 2100);
}

export function Entrance() {
  // `mounted` = present in the DOM; `visible` = opacity/interactivity.
  const [mounted, setMounted] = useState(true);
  const [visible, setVisible] = useState(true);

  // Only show once per browser session. `mounted` starts true on both server and
  // first client render (no hydration mismatch); this one-time sync hides it for
  // visitors who already entered.
  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("pcds-entered") === "1") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(false);
      setMounted(false);
    }
  }, []);

  // Lock body scroll while the entrance is on screen.
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = mounted && visible ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mounted, visible]);

  const dismiss = useCallback(() => {
    if (typeof window !== "undefined") sessionStorage.setItem("pcds-entered", "1");
    setVisible(false);
    window.setTimeout(() => setMounted(false), 460);
  }, []);

  const enter = useCallback(
    (href: string, external = false) => {
      if (external) {
        window.open(href, "_blank", "noopener,noreferrer");
        dismiss();
        return;
      }
      dismiss();
      window.setTimeout(() => scrollToTargetWhenStable(href), 60);
    },
    [dismiss],
  );

  // Escape skips into the site.
  useEffect(() => {
    if (!mounted) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") enter("#top");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mounted, enter]);

  if (!mounted) return null;

  return (
    <div
      className={`fixed inset-0 z-[120] flex flex-col overflow-y-auto bg-[#05070f] transition-opacity duration-[450ms] ease-in-out ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {/* Ambient brand glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/10 blur-[130px]" />
        <div className="absolute bottom-0 left-[8%] h-[42vmin] w-[42vmin] rounded-full bg-gold/[0.06] blur-[120px]" />
      </div>

      {/* Top bar */}
      <div className="relative flex items-center justify-between px-5 py-4 sm:px-8">
        <p className="eyebrow text-muted">
          PC Digital Solutions <span className="text-cyan/60">·</span> Digital Defense &amp; Identity Systems
        </p>
        <button
          type="button"
          onClick={() => enter("#top")}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-cyan/50 hover:text-foreground"
        >
          Skip intro <Icon.arrow className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Stage */}
      <div className="relative flex flex-1 items-center justify-center px-3 py-2 sm:px-6">
        <div className="relative w-fit">
          <img
            src={BOARD}
            alt="PC Digital Solutions — brand ecosystem"
            className="block h-auto w-auto max-h-[76vh] max-w-full rounded-2xl border border-white/10 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
          />

          {/* Light dim + gentle vignette to seat the board in the page */}
          <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[#05070f]/20" />
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl"
            style={{
              background:
                "radial-gradient(125% 100% at 50% 40%, transparent 45%, rgba(5,7,15,0.35) 78%, rgba(5,7,15,0.6) 100%)",
            }}
          />

          {/* Clickable emblem hotspots with hover-revealed crisp labels */}
          {marks.map((m) => (
            <button
              key={m.key}
              type="button"
              onClick={() => enter(m.href, m.external)}
              aria-label={`${m.label} — ${m.sub}`}
              className="group absolute z-10 outline-none"
              style={{ left: m.box.left, top: m.box.top, width: m.box.width, height: m.box.height }}
            >
              <span
                className={`absolute inset-0 ring-2 ring-transparent transition-all duration-300 ${ringAccent[m.accent]}`}
                style={{ borderRadius: m.radius }}
              />
              <span
                className={`pointer-events-none absolute left-1/2 z-20 flex -translate-x-1/2 flex-col items-center whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${
                  m.labelSide === "top" ? "bottom-full mb-2" : "top-full mt-2"
                }`}
              >
                <span className="rounded-full border border-white/10 bg-[#05070f]/90 px-3 py-1 text-[13px] font-semibold tracking-tight text-foreground shadow-lg backdrop-blur-sm">
                  {m.label}
                </span>
                <span className={`mt-1 text-[11px] font-medium ${capAccent[m.accent]}`}>{m.sub}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile portal menu (hotspots are too small to tap on phones) */}
      <div className="relative grid gap-2 px-5 pb-4 md:hidden">
        {marks.map((m) => (
          <button
            key={`m-${m.key}`}
            type="button"
            onClick={() => enter(m.href, m.external)}
            className="flex items-center justify-between rounded-xl border border-border bg-surface/70 px-4 py-3 text-left transition-colors hover:border-cyan/50"
          >
            <span>
              <span className="block text-sm font-semibold text-foreground">{m.label}</span>
              <span className={`block text-[11px] ${capAccent[m.accent]}`}>{m.sub}</span>
            </span>
            <Icon.arrow className="h-4 w-4 shrink-0 text-muted" />
          </button>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="relative flex flex-wrap items-center justify-center gap-x-6 gap-y-3 px-5 pb-6 pt-3 sm:px-8">
        <button
          type="button"
          onClick={() => enter("#top")}
          className="group inline-flex items-center gap-2 rounded-full bg-cyan px-6 py-3 text-sm font-semibold text-[#04121a] shadow-[0_14px_40px_-14px_rgba(56,225,255,0.8)] transition-all hover:brightness-110"
        >
          Enter the site
          <Icon.arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
        <button
          type="button"
          onClick={() => enter("#about")}
          className="text-xs font-medium text-muted transition-colors hover:text-cyan"
        >
          About me
        </button>
        <a
          href={profile.resumeHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={dismiss}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-cyan"
        >
          <Icon.download className="h-3.5 w-3.5" /> Résumé
        </a>
      </div>
    </div>
  );
}

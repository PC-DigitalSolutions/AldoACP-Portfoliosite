// Shared branded share-card renderer for the research route's OpenGraph and
// Twitter images. Not a route file — the reserved image files (opengraph-image,
// twitter-image) import this and declare their own route config statically.
import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";
import { research } from "@/lib/content";

export const cardSize = { width: 1200, height: 630 };
export const cardAlt = "CyberShield AI — 2026 FIFA World Cup Cyber Threat Landscape";

export function researchStaticParams() {
  return research.map((r) => ({ slug: r.slug }));
}

// The chrome eagle head from the brand board, inlined so the card is fully
// self-contained at build time.
const eagleData = readFileSync(
  join(process.cwd(), "public/brand/eagle-head.png"),
).toString("base64");
const eagleSrc = `data:image/png;base64,${eagleData}`;

const CHIPS = ["9/10 vectors routed", "909 headlines assessed", "222 flagged · $0 LLM", "MITRE ATT&CK-mapped"];

export function renderResearchCard(slug: string) {
  const paper = research.find((r) => r.slug === slug);
  const title = paper?.title ?? "Cyber Threat Landscape";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          background:
            "radial-gradient(900px 600px at 82% -10%, rgba(56,225,255,0.22), transparent 60%), radial-gradient(760px 520px at 4% 10%, rgba(79,139,255,0.16), transparent 60%), #05070d",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Eagle emblem */}
        <div
          style={{
            display: "flex",
            width: 372,
            height: 452,
            flexShrink: 0,
            borderRadius: 24,
            border: "1px solid rgba(56,225,255,0.28)",
            boxShadow: "0 30px 90px -30px rgba(56,225,255,0.55)",
            overflow: "hidden",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={eagleSrc} width={372} height={452} style={{ objectFit: "cover" }} alt="" />
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", flex: 1, height: "100%", justifyContent: "center" }}>
          {/* Brand row */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <svg width="38" height="38" viewBox="0 0 48 48" fill="none">
              <path d="M24 5.5 10 10.5V23c0 8.6 6 13.5 14 17.5 8-4 14-8.9 14-17.5V10.5L24 5.5Z" fill="#38e1ff" fillOpacity="0.16" stroke="#38e1ff" strokeWidth="2" strokeLinejoin="round" />
              <path d="m17 24 5 5 9.5-10" stroke="#38e1ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span style={{ color: "#93a2be", fontSize: 20, letterSpacing: 3, textTransform: "uppercase" }}>
              PC Digital Solutions · Research
            </span>
          </div>

          {/* Field report eyebrow */}
          <div style={{ display: "flex", marginTop: 26 }}>
            <span
              style={{
                color: "#38e1ff",
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: 4,
                textTransform: "uppercase",
                border: "1px solid rgba(56,225,255,0.35)",
                borderRadius: 999,
                padding: "6px 16px",
              }}
            >
              Threat Intelligence · Field Report
            </span>
          </div>

          {/* Title */}
          <div style={{ marginTop: 22, fontSize: 60, fontWeight: 800, color: "#e7eefb", lineHeight: 1.04, letterSpacing: -1 }}>
            {title}
          </div>

          {/* Proof chips */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 30 }}>
            {CHIPS.map((c) => (
              <span
                key={c}
                style={{
                  display: "flex",
                  fontSize: 21,
                  fontWeight: 600,
                  color: "#cfe0ff",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(147,162,190,0.28)",
                  borderRadius: 12,
                  padding: "8px 16px",
                }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...cardSize },
  );
}

import { ImageResponse } from "next/og";

export const alt =
  "Aldo Chernes-Pineda — Cybersecurity Engineer & AI Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "radial-gradient(900px 600px at 78% -8%, rgba(56,225,255,0.22), transparent 60%), radial-gradient(760px 520px at 8% 8%, rgba(79,139,255,0.16), transparent 60%), #05070d",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Brand mark + wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 48 48" fill="none">
            <path
              d="M24 5.5 10 10.5V23c0 8.6 6 13.5 14 17.5 8-4 14-8.9 14-17.5V10.5L24 5.5Z"
              fill="#38e1ff"
              fillOpacity="0.16"
              stroke="#38e1ff"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="m17 24 5 5 9.5-10"
              stroke="#38e1ff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              color: "#93a2be",
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            <span style={{ color: "#e7eefb", fontWeight: 700 }}>
              PC Digital Solutions
            </span>
            <span>by acp</span>
          </div>
        </div>

        {/* Name + headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              color: "#e7eefb",
              lineHeight: 1.05,
            }}
          >
            Aldo Chernes-Pineda
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 34,
              color: "#38e1ff",
              fontWeight: 600,
            }}
          >
            Cybersecurity Engineer &amp; AI Builder
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 26,
              color: "#93a2be",
            }}
          >
            Multi-Agent Security · Network · Data Architecture
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

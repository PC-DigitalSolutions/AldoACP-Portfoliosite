import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://pcdigitalsolutions.me";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Aldo Chernes-Pineda — Cybersecurity & IAM Professional · AI Builder · Founder",
    template: "%s · PC Digital Solutions",
  },
  description:
    "Cybersecurity and IAM professional with 16+ years in financial services risk. I build intelligent cybersecurity agents that protect, detect, and defend. Founder of PC Digital Solutions and creator of the CyberShield Universe.",
  keywords: [
    "Aldo Chernes-Pineda",
    "Cybersecurity Analyst",
    "IAM Engineer",
    "Identity and Access Management",
    "Technology Risk",
    "Financial Services Security",
    "AI Agents",
    "PC Digital Solutions",
    "CyberShield",
    "El Guardián",
    "FastAPI",
    "Next.js",
  ],
  authors: [{ name: "Aldo Chernes-Pineda" }],
  creator: "Aldo Chernes-Pineda",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Aldo Chernes-Pineda — Cybersecurity & IAM Professional · AI Builder · Founder",
    description:
      "16+ years in financial services IAM and technology risk. I build intelligent cybersecurity agents that protect, detect, and defend. Creator of the CyberShield Universe.",
    siteName: "PC Digital Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aldo Chernes-Pineda — Cybersecurity & IAM Professional · AI Builder · Founder",
    description:
      "16+ years in financial services IAM and technology risk. I build intelligent cybersecurity agents that protect, detect, and defend.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="bg-grid" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}

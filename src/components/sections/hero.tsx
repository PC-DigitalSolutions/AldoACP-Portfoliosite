"use client";

import { motion } from "framer-motion";
import { CTA } from "../ui";
import { GuardianVisual } from "../guardian-visual";
import { Icon } from "../icons";
import { profile, stats } from "@/lib/content";

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.12, delayChildren: 0.05 }}
        >
          <motion.div
            variants={rise}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-3.5 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            <span className="eyebrow text-muted">The Founder Entrance</span>
          </motion.div>

          <motion.h1
            variants={rise}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
          >
            <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.div
            variants={rise}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4"
          >
            <p className="font-mono text-sm uppercase tracking-[0.16em] text-cyan/90 sm:text-base">
              Cybersecurity &amp; IAM <span className="text-muted">•</span> AI Builder{" "}
              <span className="text-muted">•</span> Founder of PC Digital Solutions
            </p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted sm:text-xs">
              Multi-Agent Security <span className="text-gold/70">·</span> Network{" "}
              <span className="text-gold/70">·</span> Data Architecture
            </p>
          </motion.div>

          <motion.div
            variants={rise}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl rounded-xl border border-gold/25 bg-gold/[0.04] px-4 py-3"
          >
            <p className="eyebrow mb-1 text-gold/80">Forged in Financial Services</p>
            <p className="text-sm leading-relaxed text-muted">{profile.credibility}</p>
          </motion.div>

          <motion.p
            variants={rise}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-muted"
          >
            I build intelligent cybersecurity agents that{" "}
            <span className="text-foreground">protect</span>,{" "}
            <span className="text-foreground">detect</span>, and{" "}
            <span className="text-foreground">defend</span>.
          </motion.p>

          <motion.div
            variants={rise}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <CTA href="#universe" variant="primary">
              Explore My Work
              <Icon.arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </CTA>
            <CTA href="#universe" variant="ghost">
              Meet the CyberShield Universe
            </CTA>
            <CTA href={profile.resumeHref} variant="ghost">
              <Icon.download className="h-4 w-4" />
              Download Resume
            </CTA>
          </motion.div>

          <motion.dl
            variants={rise}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid max-w-lg grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-2xl font-semibold text-gradient-gold">{s.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-muted">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <GuardianVisual />
        </motion.div>
      </div>
    </section>
  );
}

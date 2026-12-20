"use client";

import { useRef } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { ArrowRight, Clapperboard, Film, Mail, Music2, Palette, Smartphone, Sparkles } from "lucide-react";
import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Reveal, SectionHeading } from "./reveal";

/* ───────── Tools marquee ───────── */
const tools = ["Premiere Pro", "After Effects", "DaVinci Resolve", "CapCut", "Final Cut Pro", "Photoshop", "Audition", "Frame.io"];

export function ToolsMarquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/5 py-6 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
      <div className="flex w-max animate-[marquee_30s_linear_infinite] gap-12 pr-12">
        {[...tools, ...tools].map((t, i) => (
          <span key={i} className="flex items-center gap-12 text-lg font-medium whitespace-nowrap text-white/40">
            {t} <span className="size-1.5 rounded-full bg-rec/60" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────── Services bento with spotlight ───────── */
export const services = [
  { icon: Clapperboard, title: "Commercials & brand films", body: "Ads and promos cut to hook in the first 2 seconds and land the message.", span: "md:col-span-2" },
  { icon: Music2, title: "Music videos", body: "Beat-synced cuts, transitions and effects that move with the track." },
  { icon: Smartphone, title: "Short-form", body: "Reels, Shorts and TikToks with captions, punch-ins and retention edits." },
  { icon: Film, title: "YouTube long-form", body: "Story structure, pacing, b-roll, sound design and thumbnails-ready frames.", span: "md:col-span-2" },
  { icon: Palette, title: "Colour grading", body: "A consistent, cinematic look across every shot." },
  { icon: Sparkles, title: "Motion graphics", body: "Titles, lower-thirds, logo reveals and animated captions.", span: "md:col-span-2" },
];

function SpotlightCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const x = useMotionValue(-999);
  const y = useMotionValue(-999);
  const bg = useTransform([x, y], ([a, b]: number[]) => `radial-gradient(350px circle at ${a}px ${b}px, oklch(0.68 0.21 35 / 0.18), transparent 70%)`);
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        x.set(-999);
        y.set(-999);
      }}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 ${className ?? ""}`}
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <div className="relative">{children}</div>
    </div>
  );
}

export function Services({ link = false }: { link?: boolean }) {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="What I do" title="Services" />
        {link && (
          <Reveal>
            <Link href="/services" className="group inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white">
              Packages & details <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        )}
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06} className={s.span}>
            <SpotlightCard className="h-full">
              <s.icon className="size-6 text-rec" />
              <h3 className="mt-6 text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-white/55">{s.body}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────── Process timeline with scroll progress ───────── */
const steps = [
  { t: "Discovery call", d: "15–30 minutes to understand your goals, audience, platform and deadline." },
  { t: "Footage & brief", d: "You send the raw files (Drive, Dropbox, WeTransfer) plus any references you love." },
  { t: "First cut", d: "I deliver a first edit with structure, music and pacing locked in." },
  { t: "Revisions", d: "Feedback with timestamps, then refinements, colour and sound polish." },
  { t: "Delivery", d: "Final exports for every platform: 16:9, 9:16, 1:1, with captions if needed." },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="mx-auto max-w-3xl scroll-mt-24 px-6 py-24">
      <SectionHeading eyebrow="How it works" title="From raw footage to final cut" />
      <div ref={ref} className="relative mt-14 pl-10">
        <div className="absolute top-2 bottom-2 left-[11px] w-px bg-white/10" />
        <motion.div className="absolute top-2 left-[11px] w-px bg-gradient-to-b from-rec to-violet-500" style={{ height: h }} />
        {steps.map((s, i) => (
          <Reveal key={s.t} delay={0.05} className="relative pb-12 last:pb-0">
            <span className="absolute top-1 -left-10 grid size-6 place-items-center rounded-full border border-white/20 bg-black font-mono text-[10px] text-white/80">
              {i + 1}
            </span>
            <h3 className="text-xl font-semibold text-white">{s.t}</h3>
            <p className="mt-1 text-white/55">{s.d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────── CTA ───────── */
export function CallToAction() {
  return (
    <section className="px-6 py-24">
      <Reveal>
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950 px-8 py-20 text-center">
          <motion.div
            aria-hidden
            className="absolute -inset-[50%] opacity-60"
            style={{ background: "conic-gradient(from 0deg, transparent, oklch(0.68 0.21 35 / 0.35), transparent 30%, oklch(0.55 0.22 290 / 0.3), transparent 60%)" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          />
          <div className="absolute inset-[1px] rounded-[2rem] bg-neutral-950/90 backdrop-blur-3xl" />
          <div className="relative">
            <p className="font-mono text-xs tracking-[0.2em] text-rec uppercase">Got footage?</p>
            <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              Let’s turn it into something people watch to the end.
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-rec px-7 py-3.5 font-medium text-black transition hover:brightness-110"
              >
                Book a free call <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-medium text-white transition hover:bg-white/10"
              >
                <Mail className="size-4" /> Send a message
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/5 px-6 py-10 text-sm text-white/40 sm:flex-row">
      <p>
        © {new Date().getFullYear()} {site.name} · {site.location}
      </p>
      <div className="flex flex-wrap justify-center gap-5">
        {nav.map((l) => (
          <Link key={l.href} href={l.href} className="hover:text-white">{l.label}</Link>
        ))}
        <a href={site.socials.youtube} className="hover:text-white">YouTube</a>
        <a href={site.socials.instagram} className="hover:text-white">Instagram</a>
      </div>
    </footer>
  );
}

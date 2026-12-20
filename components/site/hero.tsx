"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { site } from "@/lib/site";
import { videos } from "@/lib/videos";
import { Poster } from "./video-card";
import { usePlayer } from "./player";

function Timecode() {
  const [f, setF] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setF((n) => n + 1), 1000 / 25);
    return () => clearInterval(id);
  }, []);
  const p = (n: number) => String(n).padStart(2, "0");
  const s = Math.floor(f / 25);
  return (
    <span className="font-mono tabular-nums">
      {p(Math.floor(s / 3600))}:{p(Math.floor(s / 60) % 60)}:{p(s % 60)}:{p(f % 25)}
    </span>
  );
}

const headline = ["Edits", "that", "make", "people", "stop", "scrolling."];

export function Hero() {
  const open = usePlayer();
  const reel = videos.find((v) => v.featured) ?? videos[0];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);

  return (
    <section className="relative overflow-hidden pt-36 pb-24">
      {/* aurora */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-rec/25 blur-[120px]"
          animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-40 -left-40 h-[400px] w-[500px] rounded-full bg-violet-600/20 blur-[120px]"
          animate={{ x: [0, 60, 0], y: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
      </div>

      <div className="mx-auto max-w-6xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/70 backdrop-blur"
        >
          <span className="flex items-center gap-1.5 font-semibold text-rec">
            <span className="size-2 animate-pulse rounded-full bg-rec" /> REC
          </span>
          <span className="h-3 w-px bg-white/20" />
          <Timecode />
          <span className="h-3 w-px bg-white/20" />
          <span>Open for bookings</span>
        </motion.div>

        <h1 className="mt-8 text-5xl leading-[1.02] font-semibold tracking-tight text-white sm:text-7xl md:text-8xl">
          {headline.map((w, i) => (
            <motion.span
              key={i}
              className={`mr-[0.22em] inline-block ${w === "stop" ? "text-rec italic" : ""}`}
              initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.15 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="mx-auto mt-6 max-w-xl text-lg text-white/60"
        >
          I’m {site.name.split(" ")[0]}, a {site.tagline.toLowerCase()}. Commercials, music videos, YouTube and
          short-form, cut for pace, story and retention.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            onClick={() => open(reel)}
            className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-black transition hover:bg-white/90"
          >
            <Play className="size-4 fill-black" /> Watch showreel
          </button>
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-medium text-white backdrop-blur transition hover:bg-white/10"
          >
            Book a call <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>

      {/* scroll-tilt showreel */}
      <div ref={ref} className="mx-auto mt-20 max-w-5xl px-6 [perspective:1200px]">
        <motion.button
          onClick={() => open(reel)}
          style={{ rotateX, scale }}
          className="group relative block aspect-video w-full overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 shadow-[0_40px_120px_-20px] shadow-rec/30"
          aria-label="Play showreel"
        >
          <Poster video={reel} className="transition-transform duration-1000 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="relative grid size-14 place-items-center rounded-full bg-white sm:size-24 text-black transition-transform duration-300 group-hover:scale-110">
              <span className="absolute inset-0 animate-ping rounded-full bg-white/40" />
              <Play className="ml-1 size-6 fill-black sm:size-9" />
            </span>
          </div>
          <div className="absolute bottom-5 left-6 text-left">
            <p className="text-2xl font-semibold text-white">{reel.title}</p>
            <p className="text-sm text-white/60">{reel.duration}</p>
          </div>
          {/* faux timeline */}
          <div className="absolute inset-x-6 bottom-2 flex h-1 gap-0.5 opacity-70">
            {Array.from({ length: 28 }).map((_, i) => (
              <span key={i} className="flex-1 rounded-sm" style={{ background: `oklch(0.7 0.15 ${(i * 37) % 360})` }} />
            ))}
          </div>
        </motion.button>
      </div>
    </section>
  );
}

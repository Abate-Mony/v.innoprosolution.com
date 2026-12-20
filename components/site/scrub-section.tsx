"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

/**
 * Scroll-scrubbed video section.
 * ──────────────────────────────────────────────
 * Swap the clip: replace /public/scrub/scrub.mp4 (and poster.jpg).
 * Encode it so EVERY frame is a keyframe, or scrubbing will stutter:
 *
 *   ffmpeg -i in.mp4 -an -vf "scale=1280:-2" -c:v libx264 -g 1 -crf 23 \
 *          -pix_fmt yuv420p -movflags +faststart public/scrub/scrub.mp4
 *   ffmpeg -i public/scrub/scrub.mp4 -frames:v 1 -q:v 3 public/scrub/poster.jpg
 *
 * Keep it 5–8 s, 720p, under ~15 MB.
 */
const SRC = "/scrub/scrub.mp4";
const POSTER = "/scrub/poster.jpg";

const steps = [
  { t: "Footage & brief", d: "Your raw files and the story you want to tell.", at: [0.0, 0.25] },
  { t: "First cut", d: "Structure, pacing and music locked in.", at: [0.25, 0.5] },
  { t: "Colour & sound", d: "The grade and mix that make it feel finished.", at: [0.5, 0.75] },
  { t: "Delivery", d: "Exports for every platform, ready to post.", at: [0.75, 1] },
] as const;

function Step({ p, s, i }: { p: MotionValue<number>; s: (typeof steps)[number]; i: number }) {
  const [a, b] = s.at;
  const fade = 0.04;
  const first = i === 0;
  const last = i === steps.length - 1;
  // keep every input inside 0–1 and strictly increasing (required for scroll-linked animation)
  const input = first ? [0, b - fade, b + fade] : last ? [a - fade, a + fade, 1] : [a - fade, a + fade, b - fade, b + fade];
  const opacity = useTransform(p, input, first ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(p, input, first ? [0, 0, -24] : last ? [24, 0, 0] : [24, 0, 0, -24]);
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-x-0 bottom-0">
      <p className="font-mono text-xs text-rec">
        0{i + 1} / 0{steps.length}
      </p>
      <h3 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-5xl">{s.t}</h3>
      <p className="mt-2 max-w-md text-white/70 sm:text-lg">{s.d}</p>
    </motion.div>
  );
}

function Dot({ p, i }: { p: MotionValue<number>; i: number }) {
  const [a] = steps[i].at;
  const bg = useTransform(p, (v) => (v >= a ? "oklch(0.68 0.21 35)" : "rgba(255,255,255,0.25)"));
  return <motion.span style={{ background: bg }} className="size-2 rounded-full" />;
}

export function ScrubSection() {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(wrap, { margin: "200px" });
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(0);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const scale = useTransform(scrollYProgress, [0, 0.08], [0.92, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.08], [28, 0]);

  // 1. Download the whole clip in the background once the page is idle,
  //    so every seek is instant by the time the visitor gets here.
  useEffect(() => {
    if (reduce) return;
    let url = "";
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch(SRC);
        const total = Number(res.headers.get("content-length")) || 0;
        const reader = res.body!.getReader();
        const chunks: BlobPart[] = [];
        let got = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done || cancelled) break;
          chunks.push(value);
          got += value.length;
          if (total) setLoaded(got / total);
        }
        if (cancelled) return;
        url = URL.createObjectURL(new Blob(chunks, { type: "video/mp4" }));
        const v = video.current!;
        v.src = url;
        v.addEventListener("loadeddata", () => setReady(true), { once: true });
      } catch {
        // network trouble: fall back to normal streaming
        if (video.current) {
          video.current.src = SRC;
          video.current.addEventListener("loadeddata", () => setReady(true), { once: true });
        }
      }
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    const id = w.requestIdleCallback ? w.requestIdleCallback(load) : window.setTimeout(load, 800);
    return () => {
      cancelled = true;
      if (!w.requestIdleCallback) clearTimeout(id);
      if (url) URL.revokeObjectURL(url);
    };
  }, [reduce]);

  // 2. While in view, ease the video's time towards the scroll position.
  useEffect(() => {
    if (!ready || !inView || reduce) return;
    let raf = 0;
    const v = video.current!;
    let current = v.currentTime;
    const tick = () => {
      const target = scrollYProgress.get() * (v.duration - 0.05);
      current += (target - current) * 0.15;
      if (Math.abs(v.currentTime - current) > 0.008) v.currentTime = current;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready, inView, reduce, scrollYProgress]);

  return (
    <>
    <section className="mx-auto max-w-6xl px-6 py-16 motion-safe:hidden">
      <h2 className="text-3xl font-semibold">From raw footage to final cut.</h2>
      <ol className="mt-8 grid gap-6 sm:grid-cols-2">
        {steps.map(({ t, d }, i) => (
          <li key={t}>
            <h3 className="font-semibold"><span className="mr-3 font-mono text-rec">0{i + 1}</span>{t}</h3>
            <p className="mt-2 text-white/70">{d}</p>
          </li>
        ))}
      </ol>
    </section>
    <section ref={wrap} className="relative h-[400vh] motion-reduce:hidden" aria-label="From raw footage to final cut">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ scale, borderRadius: radius }} className="absolute inset-0 overflow-hidden bg-neutral-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={POSTER} alt="" className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`} />
          <video ref={video} muted playsInline preload="none" className="absolute inset-0 size-full object-cover" aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60" />
        </motion.div>

        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-between px-6 pt-28 pb-14">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-rec uppercase">How it works</p>
            <h2 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">From raw footage to final cut.</h2>
            <p className="mt-3 text-sm text-white/50">Keep scrolling ↓</p>
          </div>

          <div className="flex items-end justify-between gap-8">
            <div className="relative h-40 flex-1 sm:h-48">
              {steps.map((s, i) => (
                <Step key={s.t} p={scrollYProgress} s={s} i={i} />
              ))}
            </div>
            <div className="hidden flex-col items-center gap-3 sm:flex">
              {steps.map((_, i) => (
                <Dot key={i} p={scrollYProgress} i={i} />
              ))}
            </div>
          </div>

          <div className="absolute inset-x-6 bottom-6 h-0.5 overflow-hidden rounded bg-white/10 sm:inset-x-[max(1.5rem,calc((100%-72rem)/2+1.5rem))]">
            <motion.div style={{ width: bar }} className="h-full bg-rec" />
          </div>
        </div>

        {!ready && (
          <div className="absolute top-24 right-6 flex items-center gap-3 rounded-full bg-black/60 px-4 py-2 text-xs text-white/70 backdrop-blur">
            <span className="h-1 w-20 overflow-hidden rounded bg-white/15">
              <span className="block h-full bg-rec transition-[width]" style={{ width: `${Math.round(loaded * 100)}%` }} />
            </span>
            Loading clip
          </div>
        )}
      </div>
    </section>
    </>
  );
}

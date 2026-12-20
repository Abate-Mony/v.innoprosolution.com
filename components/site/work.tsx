"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { categories, videos } from "@/lib/videos";
import { usePlayer } from "./player";
import { Poster, VideoCard } from "./video-card";
import { Reveal, SectionHeading } from "./reveal";

export function SelectedWork() {
  const open = usePlayer();
  const selected = videos.filter((v) => !v.vertical && !v.featured).slice(0, 3);
  return (
    <section id="work" className="scroll-mt-16 px-[4%] pt-[max(20px,1.5vw)] pb-[max(40px,4vw)]">
      <div className="mb-[max(12px,.85vw)] flex items-center justify-between">
        <h2 className="text-[clamp(1.375rem,2.5vw,4rem)] font-semibold tracking-tight">Selected work</h2>
        <Link href="/work" className="flex items-center gap-1 text-[clamp(.825rem,1.2vw,1.5rem)] font-medium hover:text-rec">
          View all work <ArrowUpRight size="1em" />
        </Link>
      </div>
      <div className="grid gap-x-[1vw] gap-y-7 md:grid-cols-3">
        {selected.map((video) => (
          <button key={video.title} type="button" onClick={() => open(video)} className="group min-w-0 cursor-pointer text-left">
            <span className="relative block aspect-video overflow-hidden rounded-md bg-neutral-900">
              <Poster video={video} className="motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105" />
              {video.duration && (
                <span className="absolute right-2 bottom-2 rounded bg-black/75 px-2 py-1 font-mono text-[clamp(.75rem,.95vw,1.25rem)]">
                  {video.duration}
                </span>
              )}
            </span>
            <span className="mt-2 block text-[clamp(1rem,1.42vw,2rem)] font-semibold tracking-tight group-hover:text-rec">{video.title}</span>
            <span className="block text-[clamp(.875rem,1.17vw,1.5rem)] text-white/65">{video.category}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export function Work() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const list = videos.filter((v) => !v.vertical && !v.featured && (cat === "All" || v.category === cat));
  const shorts = videos.filter((v) => v.vertical);

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-24">
      <Reveal className="mt-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`relative rounded-full px-4 py-2 text-sm transition-colors ${cat === c ? "text-black" : "text-white/60 hover:text-white"}`}
          >
            {cat === c && (
              <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
            )}
            <span className="relative">{c}</span>
          </button>
        ))}
      </Reveal>

      <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((v, i) => (
            <motion.div
              key={v.title}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <VideoCard video={v} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {shorts.length > 0 && (
        <div className="mt-24">
          <SectionHeading eyebrow="Vertical" title="Shorts, Reels & TikToks" />
          <div className="-mx-6 mt-8 flex snap-x gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none]">
            {shorts.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08} className="w-56 shrink-0 snap-start sm:w-64">
                <VideoCard video={v} />
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { categories, videos } from "@/lib/videos";
import { VideoCard } from "./video-card";
import { Reveal, SectionHeading } from "./reveal";

export function Work({ limit, showHeading = true }: { limit?: number; showHeading?: boolean }) {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const all = videos.filter((v) => !v.vertical && !v.featured && (cat === "All" || v.category === cat));
  const list = limit ? all.slice(0, limit) : all;
  const shorts = videos.filter((v) => v.vertical);

  return (
    <section id="work" className={`mx-auto max-w-6xl scroll-mt-24 px-6 ${showHeading ? "py-24" : "pb-24"}`}>
      {showHeading && (
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Selected work" title="Recent edits" />
          {limit && (
            <Reveal>
              <Link href="/work" className="group inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white">
                View all work <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          )}
        </div>
      )}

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

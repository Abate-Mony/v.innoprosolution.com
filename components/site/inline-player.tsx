"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Link2, Play } from "lucide-react";
import { embedUrl, type Video } from "@/lib/videos";
import { Poster } from "./video-card";

/** Shows the poster first and only loads YouTube when clicked (faster page). */
export function InlinePlayer({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const src = embedUrl(video);

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 shadow-[0_40px_120px_-30px] shadow-rec/30 ${
        video.vertical ? "aspect-[9/16]" : "aspect-video"
      }`}
    >
      {playing && src ? (
        <iframe
          src={src}
          title={video.title}
          className="absolute inset-0 size-full"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : !src && video.preview ? (
        <video src={video.preview} poster={video.poster} controls playsInline preload="none" className="size-full" aria-label={video.title} />
      ) : !src && video.poster ? (
        <Poster video={video} />
      ) : (
        <button onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play ${video.title}`}>
          <Poster video={video} className="transition-transform duration-1000 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/20" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="relative grid size-16 place-items-center rounded-full bg-white transition-transform duration-300 group-hover:scale-110 sm:size-20">
              <span className="absolute inset-0 animate-ping rounded-full bg-white/40" />
              <Play className="ml-1 size-7 fill-black text-black" />
            </span>
          </span>
          {playing && !src && (
            <span className="absolute inset-x-0 bottom-6 text-center text-sm text-white/80">
              No YouTube link yet. Add it in lib/videos.ts.
            </span>
          )}
        </button>
      )}
    </div>
  );
}

export function ShareButton() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {}
      }}
      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white transition hover:bg-white/10"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={String(copied)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-flex items-center gap-2">
          {copied ? <Check className="size-4 text-rec" /> : <Link2 className="size-4" />}
          {copied ? "Link copied" : "Copy link to this project"}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

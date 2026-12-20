"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { embedUrl, slugOf, type Video } from "@/lib/videos";

const PlayerCtx = createContext<{ open: (v: Video) => void; active: boolean }>({ open: () => {}, active: false });
export const usePlayer = () => useContext(PlayerCtx).open;
export const usePlayerActive = () => useContext(PlayerCtx).active;

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [video, setVideo] = useState<Video | null>(null);
  const open = useCallback((v: Video) => setVideo(v), []);

  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setVideo(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [video]);

  const src = video ? embedUrl(video) : null;

  const caption = video && src
    ? [video.client, video.category, video.year].filter(Boolean).join(" · ")
    : video?.preview ? "Concept reel" : video?.poster ? "Concept still" : video?.category;

  return (
    <PlayerCtx.Provider value={{ open, active: Boolean(video) }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <AnimatePresence>
        {video && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideo(null)}
            role="dialog"
            aria-modal="true"
            aria-label={video.title}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 10, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className={video.vertical ? "w-full max-w-sm" : "w-full max-w-5xl"}
            >
              <div
                className={`relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 shadow-2xl shadow-rec/20 ${
                  video.vertical ? "aspect-[9/16]" : "aspect-video"
                }`}
              >
                {src ? (
                  <iframe
                    src={src}
                    title={video.title}
                    className="absolute inset-0 size-full"
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                ) : video.preview ? (
                  <video src={video.preview} poster={video.poster} controls autoPlay playsInline className="size-full" aria-label={video.title} />
                ) : video.poster ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={video.poster} alt={video.title} className="size-full object-contain" />
                ) : (
                  <p className="absolute inset-0 grid place-items-center text-white/70">Video coming soon</p>
                )}
              </div>
              <div className="mt-4 flex items-start justify-between gap-4 text-white">
                <div>
                  <p className="text-lg font-semibold">{video.title}</p>
                  <p className="text-sm text-white/60">
                    {caption}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {src && <Link
                    href={`/work/${slugOf(video)}`}
                    onClick={() => setVideo(null)}
                    className="hidden items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm transition hover:bg-white/10 sm:inline-flex"
                  >
                    Project page <ArrowUpRight className="size-4" />
                  </Link>}
                  <button
                    onClick={() => setVideo(null)}
                    className="rounded-full border border-white/15 p-2 transition hover:bg-white/10"
                    aria-label="Close video"
                  >
                    <X className="size-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PlayerCtx.Provider>
  );
}

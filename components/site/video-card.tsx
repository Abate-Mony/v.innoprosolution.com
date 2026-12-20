"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { hueFor, thumbnail, type Video } from "@/lib/videos";
import { usePlayer } from "./player";

export function Poster({ video, className }: { video: Video; className?: string }) {
  const src = thumbnail(video);
  const h = hueFor(video.title);
  if (src)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="" loading="lazy" className={cn("absolute inset-0 size-full object-cover", className)} />;
  return (
    <div
      className={cn("absolute inset-0", className)}
      style={{
        background: `radial-gradient(120% 90% at 20% 10%, oklch(0.55 0.2 ${h}) 0%, transparent 55%),
          radial-gradient(90% 80% at 90% 100%, oklch(0.45 0.18 ${(h + 70) % 360}) 0%, transparent 60%),
          oklch(0.16 0.02 ${h})`,
      }}
    >
      <div className="absolute inset-0 opacity-[0.15] [background-image:repeating-linear-gradient(90deg,#fff_0_1px,transparent_1px_24px)]" />
    </div>
  );
}

export function VideoCard({ video, className, priority }: { video: Video; className?: string; priority?: boolean }) {
  const open = usePlayer();
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 });
  const glow = useTransform([mx, my], ([x, y]: number[]) =>
    `radial-gradient(400px circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.18), transparent 45%)`
  );

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={() => open(video)}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 text-left outline-none focus-visible:ring-2 focus-visible:ring-rec",
        video.vertical ? "aspect-[9/16]" : "aspect-video",
        className
      )}
      aria-label={`Play ${video.title}`}
      data-priority={priority || undefined}
    >
      <Poster video={video} className="transition-transform duration-700 ease-out group-hover:scale-110" />
      <motion.div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: glow }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

      <div className="absolute top-3 left-3 flex items-center gap-2">
        <span className="rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/90 backdrop-blur">
          {video.category}
        </span>
      </div>
      {video.duration && (
        <span className="absolute top-3 right-3 rounded-md bg-black/60 px-1.5 py-0.5 font-mono text-[11px] text-white/90 backdrop-blur">
          {video.duration}
        </span>
      )}

      <div className="absolute inset-0 grid place-items-center">
        <span className="grid size-14 scale-75 place-items-center rounded-full bg-white/15 opacity-0 ring-1 ring-white/30 backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
          <Play className="ml-0.5 size-6 fill-white text-white" />
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="font-semibold text-white">{video.title}</p>
        <p className="text-sm text-white/60">{video.client}</p>
        <div className="mt-3 h-0.5 w-full overflow-hidden rounded bg-white/15">
          <div className="h-full w-0 bg-rec transition-[width] duration-700 ease-out group-hover:w-full" />
        </div>
      </div>
    </motion.button>
  );
}

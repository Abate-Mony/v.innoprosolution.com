"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { site } from "@/lib/site";

/**
 * To use your photo: put it at /public/me.jpg and set PHOTO = "/me.jpg".
 */
const PHOTO = "";

export function Portrait() {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 150, damping: 18 });
  const initials = site.name.split(" ").map((w) => w[0]).join("");

  return (
    <motion.div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 shadow-[0_30px_100px_-20px] shadow-rec/30"
    >
      {PHOTO ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={PHOTO} alt={site.name} className="absolute inset-0 size-full object-cover" />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(100%_80%_at_30%_10%,oklch(0.68_0.21_35/0.5),transparent_60%),radial-gradient(80%_70%_at_90%_100%,oklch(0.5_0.22_290/0.45),transparent_60%)]">
          <span className="text-8xl font-semibold tracking-tight text-white/90">{initials}</span>
        </div>
      )}
      {/* viewfinder overlay */}
      <div className="pointer-events-none absolute inset-4">
        {["top-0 left-0 border-t-2 border-l-2", "top-0 right-0 border-t-2 border-r-2", "bottom-0 left-0 border-b-2 border-l-2", "right-0 bottom-0 border-r-2 border-b-2"].map((c) => (
          <span key={c} className={`absolute size-6 border-white/70 ${c}`} />
        ))}
        <span className="absolute top-1 left-9 flex items-center gap-1.5 font-mono text-[11px] text-white/80">
          <span className="size-1.5 animate-pulse rounded-full bg-rec" /> REC
        </span>
        <span className="absolute right-9 bottom-1 font-mono text-[11px] text-white/70">4K · 25fps</span>
      </div>
    </motion.div>
  );
}

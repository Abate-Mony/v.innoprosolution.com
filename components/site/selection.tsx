"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, LayoutGrid, List, Play } from "lucide-react";
import { motion, useSpring, useReducedMotion } from "motion/react";
import { embedUrl, videos, type Video } from "@/lib/videos";
import { usePlayer } from "./player";
import { Poster } from "./video-card";

function Project({ video, index, list }: { video: Video; index: number; list: boolean }) {
  const open = usePlayer();
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 200, damping: 23 });
  const y = useSpring(0, { stiffness: 200, damping: 23 });
  const Icon = embedUrl(video) ? Play : ArrowUpRight;

  return (
    <motion.button
      type="button"
      layout={reduce ? false : "position"}
      transition={{ duration: .45, ease: [.22, 1, .36, 1] }}
      className={`group min-w-0 text-left ${list ? "flex items-center gap-[3vw] border-b border-white/20 py-4" : "block"}`}
      onClick={() => open(video)}
    >
      <span
        className={`relative block aspect-video overflow-hidden rounded bg-neutral-900 ${list ? "w-[clamp(74px,11vw,200px)] shrink-0" : ""}`}
        onPointerMove={(e) => {
          if (list || reduce || e.pointerType !== "mouse") return;
          const box = e.currentTarget.getBoundingClientRect();
          x.set((e.clientX - box.left - box.width / 2) * .72);
          y.set((e.clientY - box.top - box.height / 2) * .6);
        }}
        onPointerLeave={() => { x.set(0); y.set(0); }}
      >
        <Poster video={video} className="motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
        {!list && (
          <>
            <motion.span
              aria-hidden="true" initial={{ x: "-110%" }} whileInView={{ x: "110%" }}
              viewport={{ once: true }} transition={{ delay: index * .08, duration: .9, ease: [.22, 1, .36, 1] }}
              className="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-white/15 to-transparent motion-reduce:hidden"
            />
            <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center" style={{ x, y }}>
              <span className="grid size-14 scale-75 place-items-center rounded-full bg-rec text-white opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
                <Icon />
              </span>
            </motion.span>
            {video.duration && <span className="absolute right-2 bottom-2 rounded bg-black/80 px-2 py-1 font-mono text-xs">{video.duration}</span>}
          </>
        )}
      </span>
      <span className={`flex flex-1 items-center justify-between gap-2 ${list ? "" : "mt-3"}`}>
        <span>
          <span className="block text-[clamp(1.05rem,1.55vw,2rem)] leading-tight font-semibold tracking-tight transition-colors group-hover:text-rec">{video.title}</span>
          <span className="mt-1 block text-sm text-white/65 md:text-base">{video.category}</span>
        </span>
        {list && <span className="ml-auto hidden font-mono text-white/60 sm:block">{video.duration}</span>}
        <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 self-start transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
      </span>
    </motion.button>
  );
}

export function SelectedWork() {
  const [list, setList] = useState(false);
  const selected = videos.filter((v) => !v.vertical && !v.featured).slice(0, 3);
  return (
    <section id="work" className="grid grid-cols-[1fr_auto] items-center gap-y-5 scroll-mt-16 px-[4%] pt-6 pb-[clamp(48px,6vw,112px)]">
      <div className="flex flex-wrap items-center justify-between gap-y-2 max-sm:col-span-2">
        <h2 className="mr-auto text-[clamp(1.4rem,2.6vw,4rem)] font-semibold tracking-tight">Selected work<span className="text-rec">.</span></h2>
        <div className="mr-5 flex border-r border-white/25 pr-4 max-sm:order-last max-sm:mr-0 max-sm:border-0 max-sm:pr-0" role="group" aria-label="Layout">
          {[LayoutGrid, List].map((Icon, i) => (
            <button key={i} type="button" className="grid size-10 place-items-center text-white/50 transition-colors hover:text-white aria-pressed:text-rec"
              aria-pressed={list === Boolean(i)} aria-label={i ? "List view" : "Grid view"} onClick={() => setList(Boolean(i))}>
              <Icon size={19} />
            </button>
          ))}
        </div>
      </div>
      <div className={list ? "col-span-2 grid border-t border-white/20" : "col-span-2 grid gap-x-[1.15vw] gap-y-7 md:grid-cols-3"}>
        {selected.map((video, index) => <Project key={video.title} video={video} list={list} index={index} />)}
      </div>
      <Link href="/work" className="text-link col-span-2 justify-self-start text-[clamp(.9rem,1.18vw,1.5rem)] sm:col-span-1 sm:col-start-2 sm:row-start-1">View all work <ArrowUpRight /></Link>
    </section>
  );
}

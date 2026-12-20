"use client";

import { useRef, useState, type CSSProperties } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { motion, useInView } from "motion/react";
import { Reveal } from "./reveal";

const looks = [
  { name: "Cinema", filter: "none", colour: "#ff5424" },
  { name: "Noir", filter: "grayscale(1) contrast(1.22)", colour: "#eee" },
  { name: "Vintage", filter: "sepia(.56) saturate(1.25) contrast(.9) brightness(1.1)", colour: "#d8b16b" },
];

export function ScrubSection() {
  const frame = useRef<HTMLDivElement>(null);
  const visible = useInView(frame, { once: true, amount: .4 });
  const [look, setLook] = useState(looks[0]);
  const [split, setSplit] = useState(38);
  const [touched, setTouched] = useState(false);

  return (
    <section aria-labelledby="grade-title" className="grid items-center gap-8 border-t border-white/10 bg-[#101112] px-[4%] py-[clamp(52px,6vw,124px)] lg:grid-cols-[1fr_2fr] lg:gap-[4vw]">
      <Reveal>
        <p className="slate">Colour grading demo</p>
        <h2 id="grade-title" className="screen-title mt-6 text-[clamp(3rem,5.7vw,8rem)]">
          One frame.<br />Three looks<span className="text-rec">.</span>
        </h2>
        <p className="mt-5 max-w-sm text-pretty text-white/70">Pick a look and drag the divider to compare it with a simulated flat image.</p>
        <div className="mt-6 flex flex-wrap gap-x-5" role="group" aria-label="Colour grade">
          {looks.map((item) => (
            <button type="button" key={item.name} aria-pressed={item === look} onClick={() => setLook(item)}
              className="relative flex items-center gap-2 py-3 text-sm font-medium text-white/60 hover:text-white aria-pressed:text-white">
              <span className="size-2.5 rounded-full" style={{ backgroundColor: item.colour }} />
              {item.name}
              {item === look && <motion.span layoutId="grade" className="absolute inset-x-0 bottom-0 h-0.5 bg-white" />}
            </button>
          ))}
        </div>
      </Reveal>
      <div ref={frame} data-enter={visible && !touched} style={{ "--divider": split + "%" } as CSSProperties}
        className="comparison relative isolate aspect-[5/4] overflow-hidden rounded bg-neutral-900 sm:aspect-[2/1] lg:aspect-[1.68]">
        {/* Both layers share the same source and crop, even as the divider moves. */}
        <div className="absolute inset-0 bg-[url('/portfolio/night-train.webp')] bg-cover bg-center transition-[filter] duration-700" style={{ filter: look.filter }} />
        <div
          className="pointer-events-none absolute inset-0 bg-[url('/portfolio/night-train.webp')] bg-cover bg-center saturate-[.38] contrast-[.62] brightness-110"
          style={{ clipPath: "inset(0 calc(100% - var(--divider)) 0 0)" }}
        />
        <div className="pointer-events-none absolute inset-x-4 top-4 flex justify-between font-mono text-[11px] tracking-widest text-white uppercase">
          <span className={`bg-black/65 px-2 py-1 ${split < 18 ? "invisible" : ""}`}>Flat</span>
          <span className={`bg-black/65 px-2 py-1 ${split > 76 ? "invisible" : ""}`}>{look.name}</span>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 grid w-0.5 -translate-x-1/2 place-items-center bg-white" style={{ left: "var(--divider)" }}>
          <span className="absolute grid size-11 place-items-center rounded-full bg-white text-black shadow-xl">
            <ChevronsLeftRight size={22} />
          </span>
        </div>
        <input type="range" min="0" max="100" value={split} aria-label="Compare flat and graded image"
          aria-valuetext={`${split}% flat, ${100 - split}% ${look.name}`}
          onPointerDown={() => setTouched(true)}
          onChange={(e) => { setTouched(true); setSplit(e.currentTarget.valueAsNumber); }}
          className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0 peer"
        />
        <div className="pointer-events-none absolute inset-0 rounded peer-focus-visible:ring-4 peer-focus-visible:ring-inset peer-focus-visible:ring-rec" />
        {!touched && <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
          <span className="rounded-full bg-black/75 px-4 py-2 text-xs font-medium">Drag to compare</span>
        </div>}
      </div>
    </section>
  );
}

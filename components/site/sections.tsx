"use client";

import { useRef, useState } from "react";
import { motion, useScroll } from "motion/react";
import { ArrowUp, ArrowUpRight, Asterisk, Pause, Play, Plus } from "lucide-react";
import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Reveal } from "./reveal";

const tools = ["Premiere Pro", "After Effects", "DaVinci Resolve", "CapCut", "Final Cut Pro", "Photoshop", "Audition", "Frame.io"];

export function ToolsMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="flex items-center gap-4 border-y border-white/15 px-[4%] py-6" aria-label="Editing tools">
      <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_5%,black_95%,transparent)] motion-reduce:mask-none">
        <div className="flex w-max animate-[marquee_38s_linear_infinite] motion-reduce:w-full motion-reduce:animate-none"
          style={{ animationPlayState: paused ? "paused" : "running" }}>
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className={`flex motion-reduce:flex-wrap motion-reduce:gap-y-2 ${copy ? "motion-reduce:hidden" : ""}`}>
              {tools.map((tool) => (
                <li key={tool} className="flex items-center text-[clamp(1.2rem,2.25vw,3rem)] font-medium tracking-tighter whitespace-nowrap text-white/80">
                  {tool}<Asterisk aria-hidden="true" className="mx-[3vw] size-[1.1em] text-rec" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button type="button" aria-label={paused ? "Resume tools" : "Pause tools"} onClick={() => setPaused(!paused)}
        className="grid size-10 shrink-0 place-items-center rounded-full border border-white/30 transition-colors hover:border-rec hover:text-rec motion-reduce:hidden">
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>
    </div>
  );
}

const services = [
  { title: "Brand films & ads", frame: "skate", body: "I build the story around your product, then cut shorter versions for paid ads and social feeds." },
  { title: "Music videos", frame: "session", body: "I sync performance takes with the track and use changes in rhythm to move between scenes." },
  { title: "YouTube & long-form", frame: "fjord", body: "I shape interviews, voiceover and location footage into a story with a clear opening and a reason to keep watching." },
  { title: "Short-form edits", frame: "sprint", body: "I reframe key moments for vertical screens and add captions for viewers watching without sound." },
  { title: "Colour & sound", frame: "mix", body: "I match colour between shots, clean up dialogue and balance the music with voices and ambient sound." },
  { title: "Motion graphics", frame: "drive", body: "I animate titles, lower thirds and callouts to make names, figures and key details easy to follow." },
];

export function Services({ link = false }: { link?: boolean }) {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(true);
  return (
    <section id="services" className="scroll-mt-16 bg-[#f1efe8] px-[4%] py-[clamp(52px,6vw,124px)] text-[#101010]">
      <div className="mb-[clamp(24px,3vw,54px)] flex flex-wrap items-end justify-between gap-5">
        <Reveal>
          <p className="slate mb-5">Services</p>
          <h2 className="screen-title">What I edit<span className="text-rec">.</span></h2>
        </Reveal>
        {link && <Link href="/services" className="text-link">Explore packages <ArrowUpRight /></Link>}
      </div>
      <div className="grid items-start gap-6 md:grid-cols-[.95fr_1fr] md:gap-[6vw]">
        <div className="relative isolate aspect-[2/1] overflow-hidden rounded bg-neutral-800 md:sticky md:top-24 md:aspect-[1.25]">
          {services.map(({ frame }, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={frame} src={`/portfolio/${frame}.webp`} alt="" loading="lazy"
              style={{ clipPath: i === active ? "inset(0)" : "inset(0 100% 0 0)", transitionDelay: i === active ? "0s" : ".55s" }}
              className={`absolute inset-0 size-full object-cover ${i === active ? "z-10 transition-[clip-path] duration-500 ease-out" : "transition-[clip-path] duration-0"}`}
            />
          ))}
        </div>
        <div className="border-t border-black/25">
          {services.map(({ title, body }, i) => (
            <div key={title} className="border-b border-black/25">
              <h3>
                <button type="button" aria-expanded={expanded && i === active} aria-controls={`service-${i}`}
                  className="group flex w-full items-center gap-4 py-[clamp(14px,1.45vw,32px)] text-left"
                  onClick={() => { setExpanded(active !== i || !expanded); setActive(i); }}>
                  <span className="font-mono text-xs text-black/60">0{i + 1}</span>
                  <span className="text-[clamp(1.2rem,2.3vw,3.5rem)] leading-tight font-semibold tracking-tight transition-transform motion-safe:group-hover:translate-x-1">{title}</span>
                  <Plus aria-hidden="true" className={`ml-auto size-6 shrink-0 transition-transform duration-500 ${expanded && i === active ? "rotate-45 text-rec" : ""}`} />
                </button>
              </h3>
              <div id={`service-${i}`} aria-hidden={!expanded || i !== active}
                className={`grid transition-[grid-template-rows,opacity] duration-500 ${expanded && i === active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className="max-w-lg pr-4 pb-6 pl-8 leading-relaxed text-black/75 lg:text-lg">{body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  ["Brief", "We agree on your audience, references, budget and deadline before you send the footage."],
  ["First cut", "I choose the takes, build the story and send a private cut for you to review."],
  ["Fine cut", "You leave time-stamped notes. I refine the pacing, grade the shots and mix the sound."],
  ["Delivery", "You get the final film and the agreed versions for each platform, ready to publish."],
];

export function Process() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 90%", "end 60%"] });
  return (
    <section id="process" className="px-[4%] py-[clamp(60px,7vw,150px)]">
      <Reveal>
        <p className="slate mb-5">How it works</p>
        <h2 className="screen-title">From brief to final cut<span className="text-rec">.</span></h2>
      </Reveal>
      <div ref={track} className="relative mt-10 border-l border-white/25 md:mt-16 md:border-t md:border-l-0">
        <motion.div aria-hidden="true" className="absolute inset-x-0 -top-px hidden h-px origin-left bg-rec md:block motion-reduce:hidden" style={{ scaleX: scrollYProgress }} />
        <motion.div aria-hidden="true" className="absolute inset-y-0 -left-px w-px origin-top bg-rec md:hidden motion-reduce:hidden" style={{ scaleY: scrollYProgress }} />
        <ol className="grid gap-y-8 md:grid-cols-4">
          {steps.map(([title, body], i) => (
            <li className="relative pl-6 md:pt-8 md:pr-[3vw] md:pl-0" key={title}>
              <span aria-hidden="true" className="absolute top-1 -left-1.5 size-3 bg-rec md:-top-1.5 md:left-0" />
              <Reveal delay={i * .1}>
                <p className="font-mono text-xs tracking-widest text-white/60">0{i + 1} / 04</p>
                <h3 className="mt-3 text-[clamp(1.5rem,2.6vw,4rem)] font-medium tracking-tight">{title}</h3>
                <p className="mt-2 max-w-sm leading-relaxed text-pretty text-white/65 lg:text-lg">{body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CallToAction() {
  return (
    <section className="bg-rec px-[4%] py-[clamp(40px,5vw,100px)] text-black selection:bg-black selection:text-white">
      <p className="font-mono text-sm tracking-widest uppercase">Have a project in mind?</p>
      <Reveal>
        <h2>
          <Link href="/contact" className="screen-title group flex items-center justify-between py-[3vw] text-[18vw] focus-visible:outline-black!">
            Let’s talk
            <ArrowUpRight strokeWidth={1.8} aria-hidden="true" className="size-[.97em] transition-transform duration-500 group-hover:rotate-45" />
          </Link>
        </h2>
      </Reveal>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/50 pt-5 text-[clamp(.9rem,1.4vw,2rem)]">
        <a className="font-semibold tracking-tight hover:underline focus-visible:outline-black!" href={`mailto:${site.email}`}>{site.email}</a>
        <a className="text-link focus-visible:outline-black!" href={site.bookingUrl}>Book a free call <ArrowUpRight /></a>
      </div>
    </section>
  );
}

export function Footer() {
  const socials = Object.entries(site.socials).filter(([, url]) => !url.includes("@your-") && !url.includes("/your-"));
  return (
    <footer className="flex flex-wrap items-center justify-between gap-7 border-t border-white/15 px-[4%] py-9 text-sm text-white/70">
      <p>© {new Date().getFullYear()} {site.name} · {site.location}</p>
      <div className="flex flex-wrap gap-5">
        {nav.map(({ href, label }) => <Link key={href} href={href} className="hover:text-white">{label}</Link>)}
        {socials.map(([label, url]) => <a key={label} href={url} className="capitalize hover:text-white">{label}</a>)}
      </div>
      <a href="#top" className="group inline-flex items-center gap-2 text-white">Back to top <ArrowUp className="size-4 transition-transform group-hover:-translate-y-1" /></a>
    </footer>
  );
}

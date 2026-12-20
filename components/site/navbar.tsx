"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { site } from "@/lib/site";

const links = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        className={`flex w-full items-center justify-between gap-6 rounded-full border px-3 py-2 transition-all duration-500 ${
          scrolled ? "max-w-2xl border-white/10 bg-black/60 backdrop-blur-xl" : "max-w-6xl border-transparent bg-transparent"
        }`}
      >
        <a href="#" className="flex items-center gap-2 pl-2 font-semibold text-white">
          <span className="grid size-7 place-items-center rounded-full bg-rec text-xs font-bold text-black">▶</span>
          <span className="hidden sm:inline">{site.name}</span>
        </a>
        <div className="flex items-center gap-1 text-sm text-white/70">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hidden rounded-full px-3 py-1.5 transition hover:bg-white/10 hover:text-white sm:block">
              {l.label}
            </a>
          ))}
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="ml-2 rounded-full bg-white px-4 py-1.5 font-medium text-black transition hover:bg-white/90"
          >
            Book a call
          </a>
        </div>
      </nav>
    </motion.header>
  );
}

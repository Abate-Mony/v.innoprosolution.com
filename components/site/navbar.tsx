"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";

const links = [nav[0], { href: "/#process", label: "Inside the cut" }, ...nav.slice(1)];

export function Navbar() {
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${scrolled || open ? "bg-black/85 backdrop-blur-lg" : ""}`}
      onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}
    >
      <nav aria-label="Main" className="flex h-16 items-center justify-between gap-3 px-[4%] md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label={`${site.name} home`} onClick={() => setOpen(false)} className="w-14 md:w-[clamp(56px,4.7vw,84px)]">
          <svg viewBox="0 0 76 32" fill="currentColor" aria-hidden="true">
            <g transform="translate(11 2) skewX(-21)">
              <path d="M0 0H28V7H10V11H25V17H10V21H28V28H0Z" />
              <path fillRule="evenodd" d="M29 0H48Q58 0 58 7Q58 12 53 14Q59 15 59 20Q59 28 49 28H29ZM39 6V11H45Q48 11 48 8.5Q48 6 45 6ZM39 17V22H46Q49 22 49 19.5Q49 17 46 17Z"/>
            </g>
            <path fill="#ff450f" d="M65 21h9v9h-9z"/>
          </svg>
        </Link>
        <div id="site-menu" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col bg-black/95 px-[4%] pb-4 md:static md:flex md:flex-row md:gap-[3vw] md:bg-transparent md:p-0`}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              aria-current={pathname === href ? "page" : undefined}
              className="relative py-3 after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-rec after:transition-transform hover:after:scale-x-100 text-[clamp(1rem,1.32vw,1.4rem)] font-semibold tracking-tight transition-colors hover:text-rec aria-[current]:text-rec">
              {label}
            </Link>
          ))}
        </div>
        <a href={site.bookingUrl} onClick={() => setOpen(false)}
          className="ml-auto inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 text-sm font-semibold tracking-tight text-black transition hover:bg-rec motion-safe:hover:-translate-y-0.5 md:text-[clamp(.9rem,1.22vw,1.25rem)]">
          Book a call <ArrowUpRight size="1em" strokeWidth={2.5} />
        </a>
        <button type="button" onClick={() => setOpen(!open)} className="p-2 md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <motion.div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-rec motion-reduce:hidden" style={{ scaleX: scrollYProgress }} />
    </header>
  );
}

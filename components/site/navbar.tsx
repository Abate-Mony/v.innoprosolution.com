"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex flex-col items-center px-4"
    >
      <nav
        className={`flex w-full items-center justify-between gap-6 rounded-full border px-3 py-2 transition-all duration-500 ${
          scrolled || open ? "max-w-3xl border-white/10 bg-black/60 backdrop-blur-xl" : "max-w-6xl border-transparent bg-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-2 pl-2 font-semibold text-white" onClick={() => setOpen(false)}>
          <span className="grid size-7 place-items-center rounded-full bg-rec text-xs font-bold text-black">▶</span>
          <span className="hidden sm:inline">{site.name}</span>
        </Link>
        <div className="flex items-center gap-1 text-sm text-white/70">
          {nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative hidden rounded-full px-3 py-1.5 transition hover:text-white md:block ${isActive(l.href) ? "text-white" : ""}`}
            >
              {isActive(l.href) && (
                <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              <span className="relative">{l.label}</span>
            </Link>
          ))}
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="ml-2 rounded-full bg-white px-4 py-1.5 font-medium text-black transition hover:bg-white/90"
          >
            Book a call
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="ml-1 rounded-full p-2 text-white hover:bg-white/10 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            className="mt-2 w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-black/80 p-2 backdrop-blur-xl md:hidden"
          >
            {nav.map((l, i) => (
              <motion.div key={l.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-2xl px-4 py-3 text-lg hover:bg-white/5 ${isActive(l.href) ? "text-rec" : "text-white"}`}
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

"use client";

import { motion } from "motion/react";

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  const words = title.split(" ");
  return (
    <section className="relative overflow-hidden px-6 pt-40 pb-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute -top-48 left-1/2 h-[420px] w-[800px] -translate-x-1/2 rounded-full bg-rec/20 blur-[120px]"
          animate={{ scale: [1, 1.12, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
      </div>
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-xs tracking-[0.2em] text-rec uppercase"
        >
          {eyebrow}
        </motion.p>
        <h1 className="mt-4 max-w-4xl text-5xl leading-[1.05] font-semibold tracking-tight text-white sm:text-7xl">
          {words.map((w, i) => (
            <motion.span
              key={i}
              className="mr-[0.22em] inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.1 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
            </motion.span>
          ))}
        </h1>
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-6 max-w-2xl text-lg text-white/60"
          >
            {intro}
          </motion.p>
        )}
      </div>
    </section>
  );
}

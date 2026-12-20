"use client";

import { motion } from "motion/react";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={`motion-reduce:transform-none! motion-reduce:opacity-100! ${className ?? ""}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-32px" }}
      transition={{ duration: .75, delay, ease: [.22, 1, .36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, center }: { eyebrow: string; title: string; center?: boolean }) {
  return (
    <Reveal className={center ? "text-center" : ""}>
      <p className="font-mono text-xs tracking-[0.2em] text-rec uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-6xl">{title}</h2>
    </Reveal>
  );
}

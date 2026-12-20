import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Reveal, SectionHeading } from "@/components/site/reveal";
import { CallToAction, Process, Services } from "@/components/site/sections";
import { Faq } from "@/components/site/faq";
import { packages } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services | Emmanuel Bate, Video Editor",
  description: "Short-form, YouTube, commercial and music video editing, plus colour and motion graphics.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Editing that fits the platform."
        intro="Whether it’s a 20-second Reel or a full brand film, every edit is built around keeping your audience watching."
      />

      <section className="mx-auto max-w-6xl px-6 pb-8">
        <SectionHeading eyebrow="Packages" title="Pick a starting point" />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {packages.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <div
                className={`relative flex h-full flex-col rounded-3xl border p-7 transition-transform duration-300 hover:-translate-y-1 ${
                  p.popular ? "border-rec/50 bg-rec/[0.06] shadow-[0_30px_80px_-30px] shadow-rec/40" : "border-white/10 bg-white/[0.03]"
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-7 rounded-full bg-rec px-3 py-1 text-xs font-semibold text-black">Most requested</span>
                )}
                <h3 className="text-2xl font-semibold text-white">{p.name}</h3>
                <p className="mt-1 text-white/55">{p.for}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.includes.map((x) => (
                    <li key={x} className="flex items-start gap-3 text-white/80">
                      <Check className="mt-0.5 size-4 shrink-0 text-rec" /> {x}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`mt-8 rounded-full px-5 py-3 text-center font-medium transition ${
                    p.popular ? "bg-rec text-black hover:brightness-110" : "border border-white/15 text-white hover:bg-white/10"
                  }`}
                >
                  Get a quote
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Services />
      <Process />

      <section className="mx-auto max-w-3xl px-6 pb-16">
        <SectionHeading eyebrow="FAQ" title="Good to know" />
        <Reveal className="mt-10">
          <Faq />
        </Reveal>
      </section>

      <CallToAction />
    </>
  );
}

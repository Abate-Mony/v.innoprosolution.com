import type { Metadata } from "next";
import { PageHeader } from "@/components/site/page-header";
import { Reveal, SectionHeading } from "@/components/site/reveal";
import { CallToAction, ToolsMarquee } from "@/components/site/sections";
import { Portrait } from "@/components/site/portrait";
import { about, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About | Emmanuel Bate, Video Editor",
  description: about.intro,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title="The editor behind the cuts." intro={about.intro} />

      <section className="mx-auto grid max-w-6xl items-start gap-12 px-6 pb-24 md:grid-cols-[380px_1fr]">
        <Reveal>
          <Portrait />
        </Reveal>
        <div className="space-y-6 text-lg leading-relaxed text-white/70">
          {about.story.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.1}>
              <p>{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.4}>
            <p className="text-white">
              {site.name} · {site.location}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {about.highlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-2xl font-semibold text-white sm:text-3xl">{h.value}</p>
                <p className="mt-2 text-sm text-white/55">{h.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <SectionHeading eyebrow="How I work" title="What I care about" />
        <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {about.values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="border-t border-white/10 pt-6">
                <p className="font-mono text-xs text-rec">0{i + 1}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{v.title}</h3>
                <p className="mt-2 text-white/60">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="pb-8">
        <p className="mb-6 text-center font-mono text-xs tracking-[0.2em] text-white/40 uppercase">My toolkit</p>
        <ToolsMarquee />
      </div>

      <CallToAction />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getVideo, slugOf, thumbnail, videos } from "@/lib/videos";
import { Reveal } from "@/components/site/reveal";
import { VideoCard } from "@/components/site/video-card";
import { InlinePlayer, ShareButton } from "@/components/site/inline-player";
import { CallToAction } from "@/components/site/sections";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return videos.map((v) => ({ slug: slugOf(v) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const v = getVideo((await params).slug);
  if (!v) return {};
  const img = thumbnail(v);
  return {
    title: `${v.title} | Emmanuel Bate, Video Editor`,
    description: v.description ?? `${v.category} edit for ${v.client}.`,
    openGraph: img ? { images: [img] } : undefined,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const video = getVideo(slug);
  if (!video) notFound();

  const i = videos.indexOf(video);
  const prev = videos[(i - 1 + videos.length) % videos.length];
  const next = videos[(i + 1) % videos.length];
  const more = videos.filter((v) => v !== video && v.vertical === video.vertical).slice(0, 3);

  const facts = [
    { k: "Client", v: video.client },
    { k: "Type", v: video.category },
    { k: "Length", v: video.duration },
    { k: "Year", v: video.year?.toString() },
    { k: "Format", v: video.vertical ? "9:16 vertical" : "16:9" },
  ].filter((f) => f.v);

  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-32">
        <Reveal>
          <Link href="/work" className="group inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> All work
          </Link>
        </Reveal>

        <div className={`mt-8 grid gap-10 ${video.vertical ? "md:grid-cols-[minmax(0,380px)_1fr]" : ""}`}>
          <Reveal>
            <InlinePlayer video={video} />
          </Reveal>

          <div className={video.vertical ? "space-y-8" : "grid gap-10 md:grid-cols-[1fr_320px]"}>
            <Reveal delay={0.1}>
              <p className="font-mono text-xs tracking-[0.2em] text-rec uppercase">{video.category}</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-6xl">{video.title}</h1>
              <p className="mt-5 max-w-2xl text-lg text-white/60">
                {video.description ?? "Add a short description of this project in lib/videos.ts: the brief, what you did, and the result."}
              </p>
              <div className="mt-6">
                <ShareButton />
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <dl className="divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/[0.03] px-6">
                {facts.map((f) => (
                  <div key={f.k} className="flex justify-between gap-4 py-4 text-sm">
                    <dt className="text-white/50">{f.k}</dt>
                    <dd className="text-right text-white">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        <nav className="mt-20 grid grid-cols-2 gap-4 border-y border-white/10 py-8">
          <Link href={`/work/${slugOf(prev)}`} className="group">
            <span className="flex items-center gap-2 text-sm text-white/50">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> Previous
            </span>
            <span className="mt-1 block font-semibold text-white group-hover:text-rec">{prev.title}</span>
          </Link>
          <Link href={`/work/${slugOf(next)}`} className="group text-right">
            <span className="flex items-center justify-end gap-2 text-sm text-white/50">
              Next <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-1 block font-semibold text-white group-hover:text-rec">{next.title}</span>
          </Link>
        </nav>
      </section>

      {more.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-2xl font-semibold text-white">More work</h2>
          <div className={`mt-6 grid gap-5 ${video.vertical ? "grid-cols-2 md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
            {more.map((v, n) => (
              <Reveal key={v.title} delay={n * 0.08}>
                <VideoCard video={v} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <CallToAction />
    </>
  );
}

import type { Metadata } from "next";
import { PageHeader } from "@/components/site/page-header";
import { Work } from "@/components/site/work";
import { CallToAction } from "@/components/site/sections";

export const metadata: Metadata = {
  title: "Work | Emmanuel Bate, Video Editor",
  description: "Commercials, music videos, YouTube and short-form edits.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Every cut, in one place."
        intro="Filter by type, hit play, or open a project to see what went into it."
      />
      <Work showHeading={false} />
      <CallToAction />
    </>
  );
}

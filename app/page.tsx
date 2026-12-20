import { Hero } from "@/components/site/hero";
import { CallToAction, Process, Services, ToolsMarquee } from "@/components/site/sections";
import { ScrubSection } from "@/components/site/scrub-section";
import { SelectedWork } from "@/components/site/selection";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <ScrubSection />
      <Services link />
      <ToolsMarquee />
      <Process />
      <CallToAction />
    </>
  );
}

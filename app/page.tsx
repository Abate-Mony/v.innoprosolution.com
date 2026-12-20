import { Hero } from "@/components/site/hero";
import { CallToAction, Services, ToolsMarquee } from "@/components/site/sections";
import { ScrubSection } from "@/components/site/scrub-section";
import { SelectedWork } from "@/components/site/work";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <ToolsMarquee />
      <ScrubSection />
      <Services link />
      <CallToAction />
    </>
  );
}

import { Hero } from "@/components/site/hero";
import { CallToAction, Services, ToolsMarquee } from "@/components/site/sections";
import { ScrubSection } from "@/components/site/scrub-section";
import { Work } from "@/components/site/work";

export default function Home() {
  return (
    <>
      <Hero />
      <ToolsMarquee />
      <ScrubSection />
      <Work limit={6} />
      <Services link />
      <CallToAction />
    </>
  );
}

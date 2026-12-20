import { Hero } from "@/components/site/hero";
import { CallToAction, Process, Services, ToolsMarquee } from "@/components/site/sections";
import { Work } from "@/components/site/work";

export default function Home() {
  return (
    <>
      <Hero />
      <ToolsMarquee />
      <Work limit={6} />
      <Services link />
      <Process />
      <CallToAction />
    </>
  );
}

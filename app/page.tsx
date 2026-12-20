import { Hero } from "@/components/site/hero";
import { Navbar } from "@/components/site/navbar";
import { PlayerProvider } from "@/components/site/player";
import { CallToAction, Footer, Process, Services, ToolsMarquee } from "@/components/site/sections";
import { Work } from "@/components/site/work";

export default function Home() {
  return (
    <PlayerProvider>
      <Navbar />
      <main>
        <Hero />
        <ToolsMarquee />
        <Work />
        <Services />
        <Process />
        <CallToAction />
      </main>
      <Footer />
    </PlayerProvider>
  );
}

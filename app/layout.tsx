import type { Metadata } from "next";
import { Anton, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { Navbar } from "@/components/site/navbar";
import { PlayerProvider } from "@/components/site/player";
import { Footer } from "@/components/site/sections";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const display = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display" });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Emmanuel Bate | Video Editor",
  description: "Commercials, music videos, YouTube and short-form edits. Watch the work and book a call.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("dark h-full bg-black", "antialiased", display.variable, geistMono.variable, "font-sans", inter.variable)}
    >
      <body id="top" className="min-h-full flex flex-col bg-black text-white selection:bg-rec selection:text-black">
        <PlayerProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </PlayerProvider>
      </body>
    </html>
  );
}

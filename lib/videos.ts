/**
 * ─────────────────────────────────────────────────────────────
 *  YOUR PORTFOLIO VIDEOS
 * ─────────────────────────────────────────────────────────────
 *  Workflow:
 *   1. Edit your video.
 *   2. Upload it to YouTube (Public or Unlisted both work).
 *   3. Copy the link (any format: youtu.be/…, watch?v=…, /shorts/…).
 *   4. Add an entry below and push to GitHub. Vercel redeploys.
 *
 *  Leave `youtube` empty ("") to show a placeholder card.
 * ─────────────────────────────────────────────────────────────
 */

export type Category = "Commercial" | "Music Video" | "YouTube" | "Event" | "Short-form";

export type Video = {
  title: string;
  client: string;
  category: Category;
  youtube: string; // paste the full YouTube link here
  poster?: string; // fallback artwork until a YouTube link is set
  preview?: string; // direct MP4 for the muted homepage loop
  vertical?: boolean; // true for Shorts / Reels / TikTok-style edits
  featured?: boolean; // the one shown as the big showreel in the hero
  duration?: string; // e.g. "1:32"
  year?: number;
  description?: string;
};

export const videos: Video[] = [
  {
    title: "2026 Showreel",
    client: "InnoProSolution",
    category: "Commercial",
    youtube: "",
    featured: true,
    poster: "/portfolio/sprint.webp",
    preview: "/portfolio/concept.mp4",
    duration: "1:30",
    year: 2026,
    description: "A fast cut of my favourite edits from this year.",
  },
  { title: "Late Night Drive", client: "Artist name", category: "Music Video", youtube: "", poster: "/portfolio/drive.webp", duration: "3:12", year: 2026 },
  { title: "Product Launch Teaser", client: "Client name", category: "Commercial", youtube: "", poster: "/portfolio/launch.webp", duration: "0:45", year: 2026 },
  { title: "Afrobeats Session", client: "Artist name", category: "Music Video", youtube: "", poster: "/portfolio/session.webp", duration: "2:48", year: 2025 },
  { title: "Vlog: A Week in London", client: "Creator name", category: "YouTube", youtube: "", duration: "12:04", year: 2026 },
  { title: "Wedding Highlights", client: "Private client", category: "Event", youtube: "", duration: "4:20", year: 2025 },
  { title: "Gym Brand Promo", client: "Client name", category: "Commercial", youtube: "", duration: "1:05", year: 2025 },
  { title: "Podcast Clip #12", client: "Podcast name", category: "Short-form", youtube: "", vertical: true, duration: "0:38" },
  { title: "Recipe in 30s", client: "Creator name", category: "Short-form", youtube: "", vertical: true, duration: "0:30" },
  { title: "Before / After Grade", client: "Personal", category: "Short-form", youtube: "", vertical: true, duration: "0:22" },
  { title: "Street Interview", client: "Creator name", category: "Short-form", youtube: "", vertical: true, duration: "0:55" },
];

/* ───────────── helpers (no need to edit below) ───────────── */

export function youtubeId(url: string): string | null {
  if (!url) return null;
  const m =
    url.match(/youtu\.be\/([\w-]{11})/) ||
    url.match(/[?&]v=([\w-]{11})/) ||
    url.match(/youtube\.com\/(?:shorts|embed|live)\/([\w-]{11})/);
  if (m) return m[1];
  return /^[\w-]{11}$/.test(url) ? url : null;
}

export function thumbnail(v: Video): string | null {
  const id = youtubeId(v.youtube);
  return id ? `https://i.ytimg.com/vi/${id}/${v.vertical ? "oar2" : "maxresdefault"}.jpg` : v.poster ?? null;
}

export function embedUrl(v: Video): string | null {
  const id = youtubeId(v.youtube);
  return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1` : null;
}

export function slugOf(v: Video): string {
  return v.title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function getVideo(slug: string): Video | undefined {
  return videos.find((v) => slugOf(v) === slug);
}

/** Deterministic hue per title, used for placeholder art. */
export function hueFor(title: string): number {
  let h = 0;
  for (const c of title) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}

export const categories = ["All", ...Array.from(new Set(videos.filter((v) => !v.vertical).map((v) => v.category)))] as const;

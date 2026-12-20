# v.innoprosolution.com: video editing portfolio

Next.js 16 · Tailwind v4 · shadcn/ui · Motion (Framer Motion)

## Add a new video (the whole workflow)

1. Edit your video.
2. Upload it to YouTube (Public or Unlisted).
3. Copy the share link.
4. Open `lib/videos.ts` and add an entry:

```ts
{ title: "Gym Brand Promo", client: "FitCo", category: "Commercial",
  youtube: "https://youtu.be/XXXXXXXXXXX", duration: "1:05", year: 2026 },
```

- `vertical: true` for Shorts/Reels; these go in the vertical strip.
- `featured: true` on one video makes it the big showreel at the top.
- Thumbnails are pulled from YouTube automatically.

5. `git push`. Vercel redeploys in about a minute.

## Your details
Name, email, booking link (Calendly / Cal.com) and socials live in `lib/site.ts`.

## Run locally
```bash
npm install
npm run dev
```

## Structure
- `components/site/hero.tsx`: animated headline, REC timecode, scroll-tilt showreel
- `components/site/work.tsx`: filterable grid + Shorts strip
- `components/site/video-card.tsx`: 3D tilt / glow cards
- `components/site/player.tsx`: YouTube lightbox (privacy-enhanced embed)
- `components/site/sections.tsx`: tools marquee, services bento, process timeline, CTA, footer

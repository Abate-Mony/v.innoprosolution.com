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

## Domain
Set `url` in `lib/site.ts` to your live domain; it's used for `/sitemap.xml`.

## Your details
Name, email, booking link (Calendly / Cal.com) and socials live in `lib/site.ts`.

## Pages
- `/`: home (showreel, 6 latest edits, services, process)
- `/work`: every video, filterable, plus the Shorts strip
- `/work/[slug]`: a page per video, created automatically from `lib/videos.ts` (add a `description` for the project write-up). Share these links with clients.
- `/services`: packages (edit `packages` in `lib/site.ts`), services, process, FAQ
- `/about`: edit the copy in `about` inside `lib/site.ts`; add your photo at `public/me.jpg` and set `PHOTO` in `components/site/portrait.tsx`
- `/contact`: enquiry form + FAQ (FAQ text in `faqs` inside `lib/site.ts`)

## Make the contact form email you
The form sends through [Resend](https://resend.com) (free tier is plenty).
1. Create a Resend account, verify your domain (innoprosolution.com), create an API key.
2. In Vercel → Project → Settings → Environment Variables add:
   - `RESEND_API_KEY` = your key
   - `CONTACT_TO` = the inbox that should receive enquiries
   - `CONTACT_FROM` = e.g. `Portfolio <hello@innoprosolution.com>`
3. Redeploy. Until the key is set, the form tells visitors to email you directly.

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

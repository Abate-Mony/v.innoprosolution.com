# v.innoprosolution.com: video editing portfolio

Next.js 16 · Tailwind v4 · shadcn/ui · Motion (Framer Motion)

## Add a new video (the whole workflow)

1. Edit your video.
2. Upload it to YouTube (Public or Unlisted).
3. Copy the share link.
4. Open `lib/videos.ts`, add an entry like this one and push the change to GitHub.

```ts
{ title: "Gym Brand Promo", client: "FitCo", category: "Commercial",
  youtube: "https://youtu.be/XXXXXXXXXXX", duration: "1:05", year: 2026 },
```

- `vertical: true` for Shorts/Reels; these go in the vertical strip.
- `featured: true` on one video makes it the big showreel at the top.
- The first three landscape entries without `featured` appear under Selected work. Reorder the array to curate that row. Project thumbnails come from YouTube when linked, with optional local `poster` artwork for unlinked projects.

## Replacing the concept reel

The supplied 16-second MP4 and stills in `public/portfolio` are illustrative concept assets. Replace these with your own edits before promoting the site.

- Set the featured video's `youtube` and `duration` for the full showreel. Watch showreel opens YouTube when linked and uses the local MP4 otherwise.
- Set `preview` to a short MP4 for the muted background loop and `poster` to its opening frame. Keep the subject towards the right for the mobile crop. Remove `preview` for a static hero with a linked YouTube reel.
- Booking buttons use an email request until you set a scheduling URL in `lib/site.ts`.

The colour comparison uses one generated frame, `public/portfolio/night-train.webp`. The flat, noir and vintage looks use CSS filters for illustration. The Cinema setting shows the original artwork.

## Domain
Set `url` in `lib/site.ts` to your live domain; it's used for `/sitemap.xml`.

## Your details
Name, email, booking link (Calendly / Cal.com) and socials live in `lib/site.ts`.

## Pages
- `/`: home (showreel, selected edits, grading demo, services, tools, interactive process, contact)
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
- `components/site/hero.tsx`: reel preview, playback controls and full showreel action
- `components/site/selection.tsx`: homepage grid and list views
- `components/site/scrub-section.tsx`: draggable colour comparison
- `components/site/edit-preview.tsx`: interactive concept timeline, example feedback and format previews. The shot list and `public/portfolio/concept-wave.svg` correspond to the 16-second concept MP4 and are independent of the featured YouTube video.
- `components/site/work.tsx`: archive filters and Shorts strip
- `components/site/video-card.tsx`: 3D tilt / glow cards
- `components/site/player.tsx`: YouTube lightbox (privacy-enhanced embed)
- `components/site/sections.tsx`: tools marquee, service accordion, process timeline, CTA, footer

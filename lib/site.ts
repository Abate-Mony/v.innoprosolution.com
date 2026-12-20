export const site = {
  name: "Emmanuel Bate",
  brand: "v.innoprosolution",
  url: "https://v.innoprosolution.com",
  tagline: "Video editor for brands, artists & creators",
  location: "Chippenham, UK",
  email: "hello@innoprosolution.com",
  // Swap for your Calendly / Cal.com link
  bookingUrl: "mailto:hello@innoprosolution.com?subject=Book%20a%20call",
  socials: {
    youtube: "https://youtube.com/@your-channel",
    instagram: "https://instagram.com/your-handle",
  },
};

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/* ───────── About page copy: rewrite in your own words ───────── */
export const about = {
  intro:
    "I’m a video editor based in Chippenham, working with brands, artists and creators across the UK and online. I care about one thing: keeping people watching.",
  story: [
    "Write a few lines here about how you got into editing: the first video you cut, the software you learned on, what hooked you.",
    "Then say what you focus on now: the kind of clients you love working with and the style you’re known for.",
    "Finish with what a client can expect from working with you: communication, turnaround, attention to detail.",
  ],
  // Service terms shown as highlight tiles. Edit to match what you actually offer.
  highlights: [
    { value: "3–5 days", label: "Typical first-cut turnaround" },
    { value: "2 rounds", label: "Revisions included" },
    { value: "16:9 · 9:16 · 1:1", label: "Every platform format" },
    { value: "4K", label: "Export quality" },
  ],
  values: [
    { title: "Hook first", body: "The first seconds decide if anyone stays. I build the edit around a strong opening." },
    { title: "Story over effects", body: "Transitions and effects serve the story, never the other way round." },
    { title: "Clear communication", body: "You’ll always know where your project is and when the next version lands." },
    { title: "Sound matters", body: "Clean audio, music that fits, and sound design that makes cuts feel right." },
  ],
};

export const faqs = [
  { q: "How do I send you my footage?", a: "Google Drive, Dropbox or WeTransfer all work. Share a folder link and I’ll take it from there." },
  { q: "How long does an edit take?", a: "Short-form usually takes 1–3 days, and longer projects 3–7 days for a first cut. Tell me your deadline and I’ll confirm before we start." },
  { q: "How many revisions do I get?", a: "Two rounds of revisions are included. Timestamped notes make them quick." },
  { q: "How much does it cost?", a: "It depends on length, footage and complexity. Book a call or send the form and I’ll give you a clear quote." },
  { q: "Can you do captions and thumbnails?", a: "Yes. Animated captions are available for short-form, and I can export thumbnail-ready frames." },
];

/* ───────── Services page packages: edit to match what you offer ───────── */
export const packages = [
  {
    name: "Short-form",
    for: "Reels, Shorts & TikToks",
    includes: ["Up to 60 seconds", "Hook-first structure", "Animated captions", "Music & sound effects", "9:16 export (plus 1:1 on request)"],
  },
  {
    name: "YouTube",
    for: "Long-form videos & vlogs",
    includes: ["Story structure & pacing", "B-roll, zooms & graphics", "Sound design & music", "Colour correction", "Thumbnail-ready frames"],
    popular: true,
  },
  {
    name: "Commercial",
    for: "Ads, promos & brand films",
    includes: ["Concept-led edit", "Motion graphics & titles", "Full colour grade", "Licensed music guidance", "Cutdowns for every platform"],
  },
];

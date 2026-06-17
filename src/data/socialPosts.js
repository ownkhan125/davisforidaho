// Social Media Posts manifest. Each entry is a self-contained HTML creative
// stored under /public/social-media-posts/<slug>.html and rendered exactly
// at its native aspect ratio inside an iframe.

export const SOCIAL_POSTS = [
  // ─────────────────────────────────────────────────────────────
  // FEED (1:1 — 1080×1080)
  // ─────────────────────────────────────────────────────────────
  {
    slug: "feed-01",
    format: "feed",
    aspect: "1:1",
    width: 1080,
    height: 1080,
    title: "Manifesto Cover",
    caption: "A judicial campaign opening — letterform-led editorial mark with rust period.",
    tags: ["cover", "type", "manifesto"],
  },
  {
    slug: "feed-02",
    format: "feed",
    aspect: "1:1",
    width: 1080,
    height: 1080,
    title: "Portrait Split",
    caption: "Editorial split — candidate portrait left, biographical paragraph right.",
    tags: ["portrait", "editorial", "bio"],
  },
  {
    slug: "feed-03",
    format: "feed",
    aspect: "1:1",
    width: 1080,
    height: 1080,
    title: "Pull Quote",
    caption: "Oversized rust quotation mark anchoring an italic serif testimonial.",
    tags: ["quote", "endorsement"],
  },
  {
    slug: "feed-04",
    format: "feed",
    aspect: "1:1",
    width: 1080,
    height: 1080,
    title: "Four Principles",
    caption: "Roman-numeral grid of principles on evergreen with rust accents.",
    tags: ["principles", "grid", "evergreen"],
  },
  {
    slug: "feed-05",
    format: "feed",
    aspect: "1:1",
    width: 1080,
    height: 1080,
    title: "Date Marquee",
    caption: "Editorial date plate — May 19, 2026 set as a calendar mark.",
    tags: ["date", "election", "marquee"],
  },
  {
    slug: "feed-06",
    format: "feed",
    aspect: "1:1",
    width: 1080,
    height: 1080,
    title: "Counties Atlas",
    caption: "Four county marks plotted over a faint Idaho landscape.",
    tags: ["counties", "district", "atlas"],
  },
  {
    slug: "feed-07",
    format: "feed",
    aspect: "1:1",
    width: 1080,
    height: 1080,
    title: "Stats Triptych",
    caption: "Three large statistics with hairline rules — record at a glance.",
    tags: ["stats", "record"],
  },
  {
    slug: "feed-08",
    format: "feed",
    aspect: "1:1",
    width: 1080,
    height: 1080,
    title: "Davis Dispatch",
    caption: "A newspaper-style editorial layout with masthead and column rules.",
    tags: ["newspaper", "editorial", "dispatch"],
  },
  {
    slug: "feed-09",
    format: "feed",
    aspect: "1:1",
    width: 1080,
    height: 1080,
    title: "Endorsement Portrait",
    caption: "Circular portrait, curved attribution and giant MD watermark.",
    tags: ["endorsement", "portrait"],
  },
  {
    slug: "feed-10",
    format: "feed",
    aspect: "1:1",
    width: 1080,
    height: 1080,
    title: "For Idaho",
    caption: "Cinematic landscape with overlaid display headline and vignette.",
    tags: ["landscape", "cinematic", "idaho"],
  },

  // ─────────────────────────────────────────────────────────────
  // STORY (9:16 — 1080×1920)
  // ─────────────────────────────────────────────────────────────
  {
    slug: "story-01",
    format: "story",
    aspect: "9:16",
    width: 1080,
    height: 1920,
    title: "Vertical Banner",
    caption: "Stacked display serif with vertical accent rail.",
    tags: ["banner", "vertical", "type"],
  },
  {
    slug: "story-02",
    format: "story",
    aspect: "9:16",
    width: 1080,
    height: 1920,
    title: "Countdown Mark",
    caption: "May · 19 · 2026 stacked vertical with hairlines between.",
    tags: ["countdown", "date"],
  },
  {
    slug: "story-03",
    format: "story",
    aspect: "9:16",
    width: 1080,
    height: 1920,
    title: "Principle I",
    caption: "Single Roman-numeral principle in editorial layout.",
    tags: ["principle", "numeral"],
  },
  {
    slug: "story-04",
    format: "story",
    aspect: "9:16",
    width: 1080,
    height: 1920,
    title: "Portrait Sash",
    caption: "Tall portrait with repeated 'Judge Davis' vertical sash overlay.",
    tags: ["portrait", "sash"],
  },
  {
    slug: "story-05",
    format: "story",
    aspect: "9:16",
    width: 1080,
    height: 1920,
    title: "Quote Stack",
    caption: "Centered serif quote between rust glyphs over parchment.",
    tags: ["quote", "stack"],
  },
  {
    slug: "story-06",
    format: "story",
    aspect: "9:16",
    width: 1080,
    height: 1920,
    title: "Counties Column",
    caption: "Vertical roll of Fourth District county names with hairlines.",
    tags: ["counties", "column"],
  },
  {
    slug: "story-07",
    format: "story",
    aspect: "9:16",
    width: 1080,
    height: 1920,
    title: "Open Letter",
    caption: "Editorial letter — eyebrow, body and signed monogram.",
    tags: ["letter", "manifesto"],
  },
  {
    slug: "story-08",
    format: "story",
    aspect: "9:16",
    width: 1080,
    height: 1920,
    title: "Press Tile",
    caption: "Editorial press tile — portrait inset and pull quote.",
    tags: ["press", "endorsement"],
  },
  {
    slug: "story-09",
    format: "story",
    aspect: "9:16",
    width: 1080,
    height: 1920,
    title: "Editorial Cover",
    caption: "Volume / Issue magazine cover with giant display headline.",
    tags: ["cover", "magazine"],
  },
  {
    slug: "story-10",
    format: "story",
    aspect: "9:16",
    width: 1080,
    height: 1920,
    title: "Save the Date",
    caption: "Stamp-style date plate — official election save-the-date.",
    tags: ["save-the-date", "stamp"],
  },
];

export const FEED_POSTS = SOCIAL_POSTS.filter((p) => p.format === "feed");
export const STORY_POSTS = SOCIAL_POSTS.filter((p) => p.format === "story");

export function getPostBySlug(slug) {
  return SOCIAL_POSTS.find((p) => p.slug === slug);
}

export function getAdjacent(slug) {
  const idx = SOCIAL_POSTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: SOCIAL_POSTS[(idx - 1 + SOCIAL_POSTS.length) % SOCIAL_POSTS.length],
    next: SOCIAL_POSTS[(idx + 1) % SOCIAL_POSTS.length],
  };
}

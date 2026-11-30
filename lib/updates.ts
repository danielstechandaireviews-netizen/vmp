import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

// YouTube Updates (/youtube-updates): daily posts on YouTube news, policy and requirement changes, compliance,
// and (some days) success nuggets. One Markdown file per post in content/updates/, named by date:
// content/updates/2026-11-27.md -> /youtube-updates/2026-11-27
// (a second post on the same day can use a suffix, e.g. 2026-11-27-shorts.md).
//
// Front matter:
//   title, summary, date (YYYY-MM-DD), category (one of CATEGORIES)
//   source, sourceLabel (optional link to YouTube's own page; use it for news and policy posts)
//   banner: { kicker, headline, highlight, points: [{ title, text }] }   -> used by `npm run updates:render`
//
// Posts are kept for UPDATE_DAYS days. Older ones are left out of the build, hidden in the browser
// if a page outlives them, and deleted from the repo by `npm run updates:prune`.

export const UPDATE_DAYS = 90;
export const CATEGORIES = ["Policy update", "Requirement change", "YouTube news", "Compliance", "Success nugget"] as const;
export const BASE_PATH = "/youtube-updates";

const DIR = path.join(process.cwd(), "content", "updates");
const IMG_DIR = path.join(process.cwd(), "public", "youtube-updates");
const SLUG = /^\d{4}-\d{2}-\d{2}(-[a-z0-9-]+)?$/;

export type UpdateMeta = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  /** Last day the post is shown (date + UPDATE_DAYS), YYYY-MM-DD. */
  expires: string;
  category: string;
  source?: string;
  sourceLabel?: string;
  /** Public paths of the shareable images, when they have been rendered. */
  feedImage?: string;
  storyImage?: string;
};

export type Update = UpdateMeta & { html: string };

function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function read(slug: string): { meta: UpdateMeta; body: string } {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, `${slug}.md`), "utf8"));
  for (const field of ["title", "summary", "date"]) {
    if (!data[field]) throw new Error(`content/updates/${slug}.md is missing "${field}" in its front matter`);
  }
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date);
  const img = (kind: string) =>
    fs.existsSync(path.join(IMG_DIR, `${slug}-${kind}.png`)) ? `${BASE_PATH}/${slug}-${kind}.png` : undefined;
  return {
    meta: {
      slug,
      title: String(data.title),
      summary: String(data.summary),
      date,
      expires: addDays(date, UPDATE_DAYS),
      category: data.category ? String(data.category) : "YouTube news",
      source: data.source ? String(data.source) : undefined,
      sourceLabel: data.sourceLabel ? String(data.sourceLabel) : undefined,
      feedImage: img("feed"),
      storyImage: img("story"),
    },
    body: content,
  };
}

/** Posts from the last UPDATE_DAYS days (none dated in the future), newest first. */
export function getActiveUpdates(): UpdateMeta[] {
  if (!fs.existsSync(DIR)) return [];
  const now = today();
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && SLUG.test(f.replace(/\.md$/, "")))
    .map((f) => read(f.replace(/\.md$/, "")).meta)
    .filter((n) => n.date <= now && n.expires >= now)
    .sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
}

export function getUpdate(slug: string): Update | undefined {
  if (!getActiveUpdates().some((n) => n.slug === slug)) return undefined;
  const { meta, body } = read(slug);
  return { ...meta, html: marked.parse(body, { async: false }) };
}

/**
 * Inline script that hides posts whose 90 days are up, for when the static site hasn't been rebuilt yet.
 * Elements with data-expires="YYYY-MM-DD" are removed once that day has passed.
 */
export const EXPIRY_SCRIPT = `(function(){var t=new Date().toISOString().slice(0,10);document.querySelectorAll('[data-expires]').forEach(function(el){if(el.getAttribute('data-expires')<t){if(el.hasAttribute('data-expired-redirect')){location.replace('${BASE_PATH}');}else{el.remove();}}});})();`;

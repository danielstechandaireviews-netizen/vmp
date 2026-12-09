import fs from "node:fs";
import path from "node:path";

// Hall of Fame (/hall-of-fame): channels that hit YouTube's requirements, got approved for YPP or got monetized.
// Every entry lives in content/hall-of-fame.json. Add a channel only with its owner's permission.
//
// One entry looks like this (only channel, category and date are required):
//   {
//     "channel": "History Unboxed",
//     "handle": "@historyunboxed",
//     "url": "https://www.youtube.com/@historyunboxed",
//     "category": "monetized",                  // one of the CATEGORY keys below
//     "date": "2026-12-14",                     // YYYY-MM-DD, the day they hit it
//     "niche": "AI history documentaries",
//     "stat": "Monetized in 11 weeks",          // the headline number or achievement
//     "avatar": "/hall-of-fame/historyunboxed.jpg",  // optional: put the image in public/hall-of-fame/
//     "quote": "VMP took us from 0 to monetized.",    // optional: the creator's own words
//     "faceless": true                          // optional: shows a "Faceless AI" badge
//   }
// Newest entries show first in each category. A category with no entries shows "seat reserved" cards.

export type CategoryKey = "monetized" | "approved" | "subs" | "hours" | "shorts";

export type Category = {
  key: CategoryKey;
  /** The royal title of the tier. */
  title: string;
  /** What a channel did to be listed here. */
  achievement: string;
  blurb: string;
  rank: "crown" | "seal" | "guard";
};

export const CATEGORIES: Category[] = [
  {
    key: "monetized",
    title: "The Crown",
    achievement: "Monetized",
    blurb: "Channels now earning from ads and YouTube's revenue share. The highest honour in the Hall.",
    rank: "crown",
  },
  {
    key: "approved",
    title: "The Royal Seal",
    achievement: "YPP Approved",
    blurb: "Channels reviewed and accepted into the YouTube Partner Program.",
    rank: "seal",
  },
  {
    key: "subs",
    title: "The Thousand",
    achievement: "1,000 Subscribers",
    blurb: "Channels that crossed the 1,000-subscriber requirement.",
    rank: "guard",
  },
  {
    key: "hours",
    title: "Keepers of the Hours",
    achievement: "4,000 Watch Hours",
    blurb: "Channels that reached 4,000 public watch hours in 12 months (8,000 from Feb 1, 2027).",
    rank: "guard",
  },
  {
    key: "shorts",
    title: "The Ten Million",
    achievement: "10M Shorts Views",
    blurb: "Channels that hit 10 million Shorts views in 90 days (20 million from Feb 1, 2027).",
    rank: "guard",
  },
];

export type Inductee = {
  channel: string;
  handle?: string;
  url?: string;
  category: CategoryKey;
  date: string;
  niche?: string;
  stat?: string;
  avatar?: string;
  quote?: string;
  faceless?: boolean;
};

const FILE = path.join(process.cwd(), "content", "hall-of-fame.json");
const KEYS = new Set(CATEGORIES.map((c) => c.key));

export function getInductees(): Inductee[] {
  if (!fs.existsSync(FILE)) return [];
  const raw = JSON.parse(fs.readFileSync(FILE, "utf8")) as Inductee[];
  return raw
    .filter((i) => i && i.channel && KEYS.has(i.category) && /^\d{4}-\d{2}-\d{2}$/.test(i.date))
    .sort((a, b) => b.date.localeCompare(a.date));
}

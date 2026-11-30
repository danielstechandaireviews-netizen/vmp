export type PackageKey = "watchHours" | "longForm" | "subscribers";

export type Package = {
  name: string;
  price: string;
  priceNote: string;
  pitch: string;
};

// Mirrors the package cards on the homepage (public/index.html). Keep them in sync.
export const PACKAGES: Record<PackageKey, Package> = {
  watchHours: {
    name: "Watch Hours Only",
    price: "$200",
    priceNote: "one-time · 4K hours (8K: $300) · was $300",
    pitch:
      "A personalized watch-hour strategy, a retention-focused content calendar and a written action plan, built to close the gap to 4,000 hours before the Feb 1, 2027 change.",
  },
  longForm: {
    name: "Long-Form Monetization — Faceless AI Niche",
    price: "$280",
    priceNote: "per month for 3 months ($840 total) · was $350/month",
    pitch:
      "We build and run a faceless long-form channel for you: niche research, 2 videos a week, a daily Short, editing, posting and monthly reports, backed by our Work-Until-Eligible commitment.",
  },
  subscribers: {
    name: "Subscriber Growth — Real Subscribers",
    price: "$150",
    priceNote: "for 1,000 subscribers · or $75 for 500 · delivered over 1 month",
    pitch:
      "Real subscribers from targeted promotion of your videos to viewers in your niche, arriving gradually over a month so they stay. No bots or fake accounts.",
  },
};

export const SITE_URL = "https://viralmonipoint.com";
export const CONTACT_URL = "/#contact";
export const PACKAGES_URL = "/#packages";

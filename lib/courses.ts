import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

// Products sold on our Selfany store, one Markdown file each in content/courses/.
// The file name is the URL slug: content/courses/foo.md -> /courses/foo.
// Front matter: title, kind (course | service), order, priceUSD, image, selfany (product URL), summary,
// The "selfany" link may instead be a WhatsApp link (https://wa.me/...) for a product not yet on the store.
// and optionally priceUnit ("/month") and priceDetail ("for 3 months · $840 total") for recurring prices.

const DIR = path.join(process.cwd(), "content", "courses");

export const STORE_URL = "https://viralmonipoint.selfany.com/";
export const WHATSAPP_URL = "https://wa.me/";

/** True when the product is bought by messaging us on WhatsApp instead of the Selfany store. */
export function sellsOnWhatsApp(course: { selfany: string }): boolean {
  return course.selfany.startsWith(WHATSAPP_URL);
}

/** The label of a product's buy button. */
export function buyLabel(course: { selfany: string; kind: CourseKind }): string {
  if (!sellsOnWhatsApp(course)) return "Buy on Selfany";
  return course.kind === "course" ? "Enroll on WhatsApp" : "Order on WhatsApp";
}

export type CourseKind = "course" | "service";

export type CourseMeta = {
  slug: string;
  title: string;
  kind: CourseKind;
  order: number;
  priceUSD: number;
  /** Optional billing unit shown after the price, e.g. "/month". */
  priceUnit?: string;
  /** Optional line under the price, e.g. "for 3 months · $840 total". */
  priceDetail?: string;
  image: string;
  selfany: string;
  summary: string;
};

export type Course = CourseMeta & { html: string };

function read(slug: string): { meta: CourseMeta; body: string } {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, `${slug}.md`), "utf8"));
  for (const field of ["title", "kind", "priceUSD", "image", "selfany", "summary"]) {
    if (data[field] === undefined || data[field] === "") {
      throw new Error(`content/courses/${slug}.md is missing "${field}" in its front matter`);
    }
  }
  if (!String(data.selfany).startsWith(STORE_URL) && !String(data.selfany).startsWith(WHATSAPP_URL)) {
    throw new Error(`content/courses/${slug}.md: "selfany" must be a product URL on ${STORE_URL} or a ${WHATSAPP_URL} link`);
  }
  return {
    meta: {
      slug,
      title: String(data.title),
      kind: data.kind === "service" ? "service" : "course",
      order: Number(data.order ?? 99),
      priceUSD: Number(data.priceUSD),
      priceUnit: data.priceUnit ? String(data.priceUnit) : undefined,
      priceDetail: data.priceDetail ? String(data.priceDetail) : undefined,
      image: String(data.image),
      selfany: String(data.selfany),
      summary: String(data.summary),
    },
    body: content,
  };
}

export function getAllCourses(): CourseMeta[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => read(f.replace(/\.md$/, "")).meta)
    .sort((a, b) => a.order - b.order);
}

export function getCourse(slug: string): Course | undefined {
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(path.join(DIR, `${slug}.md`))) return undefined;
  const { meta, body } = read(slug);
  return { ...meta, html: marked.parse(body, { async: false }) };
}

export function formatUSD(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

export const KIND_LABEL: Record<CourseKind, string> = {
  course: "Online course",
  service: "Done for you",
};

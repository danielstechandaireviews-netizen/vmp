import Link from "next/link";
import { SocialLinks } from "@/components/SocialLinks";
import { ToolsMenu } from "@/components/ToolsMenu";
import { PACKAGES_URL } from "@/lib/packages";

export function Logo({ tag = "Creator Services", dark = false }: { tag?: string; dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 no-underline" aria-label="ViralMoniPoint home">
      <svg viewBox="0 0 40 40" aria-hidden="true" className="size-10 flex-none">
        <rect width="40" height="40" rx="9" fill="#FFC400" />
        <g transform="translate(1 2) scale(0.92)">
          <path d="M7.5 15H16L20 25L28.5 5H38L24.5 35H15.5Z" fill="#0b0b0c" stroke="#0b0b0c" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M4.5 2.5V14.5L14.5 8.5Z" fill="#E4161B" stroke="#E4161B" strokeWidth="3" strokeLinejoin="round" />
        </g>
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[19px] font-black tracking-[-0.03em] ${dark ? "text-white" : "text-ink"}`}>
          ViralMoniPoint
        </span>
        <span className={`mt-1.5 font-display text-[8.5px] font-bold uppercase tracking-[0.36em] max-[420px]:hidden ${dark ? "text-[#9a9aa2]" : "text-grey"}`}>
          {tag}
        </span>
      </span>
    </Link>
  );
}

// `wide` links are hidden on narrow phones so the header fits.
const NAV = [
  { href: "/courses", label: "Courses", wide: false },
  { href: PACKAGES_URL, label: "Price", wide: true },
  { href: "/youtube-updates", label: "YouTube Updates", wide: true },
  { href: "/hall-of-fame", label: "Hall of Fame", wide: true },
  { href: "/blog", label: "Blog", wide: true },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-5 py-3">
        <Logo tag="Free Creator Tools" />
        <nav className="flex items-center gap-5 sm:gap-7" aria-label="Main">
          <ToolsMenu />
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-bold text-grey no-underline hover:text-ink ${item.wide ? "max-[480px]:hidden" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t-[6px] border-yellow bg-ink py-10 text-white">
      <div className="mx-auto max-w-[1120px] px-5">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-5">
          <Logo dark />
          <div className="flex flex-wrap gap-5 text-[13.5px] font-semibold">
            <Link href="/tools" className="text-[#c9c9cf] no-underline hover:text-yellow">Free Tools</Link>
            <Link href="/courses" className="text-[#c9c9cf] no-underline hover:text-yellow">Courses</Link>
            <Link href={PACKAGES_URL} className="text-[#c9c9cf] no-underline hover:text-yellow">Price</Link>
            <Link href="/blog" className="text-[#c9c9cf] no-underline hover:text-yellow">Blog</Link>
            <Link href="/youtube-updates" className="text-[#c9c9cf] no-underline hover:text-yellow">YouTube Updates</Link>
            <Link href="/hall-of-fame" className="text-[#c9c9cf] no-underline hover:text-yellow">Hall of Fame</Link>
            <a href="/partners" className="text-[#c9c9cf] no-underline hover:text-yellow">Partners</a>
            <Link href="/privacy" className="text-[#c9c9cf] no-underline hover:text-yellow">Privacy Policy</Link>
          </div>
        </div>
        <div className="mb-6">
          <SocialLinks />
        </div>
        <p className="m-0 max-w-[80ch] text-xs leading-relaxed text-[#8a8a92]">
          © {new Date().getFullYear()} ViralMoniPoint. Prices in USD. Monetization eligibility and approval are set by
          YouTube and not guaranteed. Independent creator service — not affiliated with, endorsed by, or sponsored by
          YouTube or Google.
        </p>
      </div>
    </footer>
  );
}

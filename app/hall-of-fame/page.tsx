import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { toolMetadata } from "@/components/ToolLayout";
import { formatDate } from "@/lib/blog";
import { CATEGORIES, getInductees, type Category, type Inductee } from "@/lib/hallOfFame";
import { PACKAGES_URL } from "@/lib/packages";
import s from "./hof.module.css";

export const metadata = toolMetadata({
  title: "Hall of Fame: Channels That Got Monetized | ViralMoniPoint",
  description:
    "The ViralMoniPoint Hall of Fame celebrates creators who hit 1,000 subscribers, 4,000 watch hours or 10M Shorts views, got approved for the YouTube Partner Program and got monetized.",
  path: "/hall-of-fame",
});

const NOMINATE_URL =
  "https://wa.me/2348037723164?text=" +
  encodeURIComponent("Hi ViralMoniPoint! My channel just hit a YouTube milestone and I'd like to be added to the Hall of Fame. Channel link: ");

/* ---------- Royal emblems (inline SVG, gold gradient) ---------- */

function Gold({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFF1B8" />
        <stop offset=".35" stopColor="#FFD34D" />
        <stop offset=".6" stopColor="#FFC400" />
        <stop offset="1" stopColor="#B8860B" />
      </linearGradient>
    </defs>
  );
}

function Crown({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <Gold id={id} />
      <path
        d="M8 22l12 10 12-18 12 18 12-10-5 26H13L8 22z"
        fill={`url(#${id})`}
        stroke="#7a5a08"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <rect x="13" y="49" width="38" height="6" rx="2" fill={`url(#${id})`} stroke="#7a5a08" strokeWidth="1.2" />
      <circle cx="8" cy="21" r="3.2" fill={`url(#${id})`} />
      <circle cx="32" cy="12" r="3.6" fill={`url(#${id})`} />
      <circle cx="56" cy="21" r="3.2" fill={`url(#${id})`} />
      <circle cx="32" cy="38" r="3.4" fill="#E4161B" />
      <circle cx="21" cy="41" r="2.2" fill="#5b2a8c" />
      <circle cx="43" cy="41" r="2.2" fill="#5b2a8c" />
    </svg>
  );
}

function SealIcon({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <Gold id={id} />
      <path
        d="M32 4l6 6 8-2 2 8 8 2-2 8 6 6-6 6 2 8-8 2-2 8-8-2-6 6-6-6-8 2-2-8-8-2 2-8-6-6 6-6-2-8 8-2 2-8 8 2z"
        fill={`url(#${id})`}
      />
      <circle cx="32" cy="32" r="15" fill="#120f16" />
      <path d="M24.5 32.5l5 5 10-11" fill="none" stroke={`url(#${id})`} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ShieldIcon({ id, label }: { id: string; label: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <Gold id={id} />
      <path d="M32 5l22 8v17c0 14-9.5 24-22 29C19.5 54 10 44 10 30V13l22-8z" fill={`url(#${id})`} />
      <path d="M32 11l17 6v13c0 11-7.3 19-17 23-9.7-4-17-12-17-23V17l17-6z" fill="#120f16" />
      <text
        x="32"
        y="37"
        textAnchor="middle"
        fontFamily="Montserrat, Arial Black, sans-serif"
        fontWeight="900"
        fontSize={label.length > 2 ? 12 : 15}
        fill={`url(#${id})`}
      >
        {label}
      </text>
    </svg>
  );
}

function Emblem({ cat }: { cat: Category }) {
  const id = `g-${cat.key}`;
  if (cat.rank === "crown") return <Crown id={id} />;
  if (cat.rank === "seal") return <SealIcon id={id} />;
  const label = cat.key === "subs" ? "1K" : cat.key === "hours" ? "4K" : "10M";
  return <ShieldIcon id={id} label={label} />;
}

function Laurel() {
  // Two laurel branches forming a wreath around the inductee count.
  // Leaves run from the bottom (-65°) up each side towards the top (70°), leaving gaps top and bottom.
  const leaves = Array.from({ length: 9 }, (_, i) => -65 + i * 17);
  const branch = (side: 1 | -1) =>
    leaves.map((deg) => {
      const a = (deg * Math.PI) / 180;
      const x = 84 + side * Math.cos(a) * 70;
      const y = 84 - Math.sin(a) * 70;
      // Lay each leaf along the circle, tilted slightly outward like a real laurel.
      const rot = side * -(deg + 90) + side * 25;
      return <ellipse key={`${side}${deg}`} cx={x.toFixed(2)} cy={y.toFixed(2)} rx="10" ry="4.2" transform={`rotate(${rot} ${x.toFixed(2)} ${y.toFixed(2)})`} fill="url(#laurel)" />;
    });
  return (
    <svg viewBox="0 0 168 168" aria-hidden="true">
      <Gold id="laurel" />
      <circle cx="84" cy="84" r="58" fill="#120f16" stroke="url(#laurel)" strokeWidth="1.5" />
      <circle cx="84" cy="84" r="52" fill="none" stroke="rgba(255,196,0,.25)" strokeWidth="1" strokeDasharray="2 4" />
      {branch(1)}
      {branch(-1)}
    </svg>
  );
}

function Diamond() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2l5 10-5 10-5-10z" fill="currentColor" />
    </svg>
  );
}

/* ---------- Cards ---------- */

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

function InducteeCard({ item, cat }: { item: Inductee; cat: Category }) {
  const isCrown = cat.rank === "crown";
  return (
    <article className={`${s.card} ${isCrown ? s.crownCard : ""}`}>
      <div className={s.cardBody}>
        <div className={s.avatar}>
          {isCrown && <Crown id={`ac-${item.channel.replace(/\W/g, "")}`} className={s.avatarCrown} />}
          {item.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.avatar} alt={item.channel} width={92} height={92} loading="lazy" />
          ) : (
            <span className={s.initials}>{initials(item.channel)}</span>
          )}
        </div>
        <h3 className={s.cardName}>{item.channel}</h3>
        {item.handle && <p className={s.cardHandle}>{item.handle}</p>}
        <p className={`${s.cardStat} ${s.goldText}`}>{item.stat ?? cat.achievement}</p>
        <div className={s.chips}>
          {item.niche && <span className={s.chip}>{item.niche}</span>}
          {item.faceless && <span className={s.chip}>Faceless AI</span>}
        </div>
        {item.quote && <p className={s.quote}>&ldquo;{item.quote}&rdquo;</p>}
        <div className={s.cardFoot}>
          <span>Inducted {formatDate(item.date)}</span>
          {item.url && (
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              Visit channel →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function EmptySeat({ cat, n }: { cat: Category; n: number }) {
  return (
    <div className={s.seat}>
      <div className={s.avatar}>
        <span className={s.initials}>
          {cat.rank === "crown" ? <Crown id={`seat-${cat.key}-${n}`} /> : <Diamond />}
        </span>
      </div>
      <p className={s.seatTitle}>This seat is reserved</p>
      <p className={s.seatText}>For the next channel to reach {cat.achievement}. It could be yours.</p>
      <a className={s.seatLink} href={PACKAGES_URL}>
        Claim your seat →
      </a>
    </div>
  );
}

/* ---------- Page ---------- */

export default function HallOfFamePage() {
  const all = getInductees();
  const byCat = (key: Category["key"]) => all.filter((i) => i.category === key);

  return (
    <>
      <SiteHeader />
      <main className={s.page}>
        <section className={s.hero}>
          <Crown id="hero-crown" className={s.crown} />
          <p className={s.eyebrow}>ViralMoniPoint · Est. 2026</p>
          <h1 className={`${s.title} ${s.goldText}`}>Hall of Fame</h1>
          <p className={s.lede}>
            Every creator here did the hard part: original content, uploaded consistently, until YouTube said yes. This is
            where we honour the channels that hit the requirements, earned their approval and got monetized.
          </p>
          <div className={s.heroActions}>
            <a className={s.btnGold} href={PACKAGES_URL}>
              Start your journey
            </a>
            <a className={s.btnGhost} href={NOMINATE_URL} target="_blank" rel="noopener noreferrer">
              Nominate your channel
            </a>
          </div>
          <div className={s.seal}>
            <Laurel />
            <div className={s.sealInner}>
              <div className={`${s.sealNum} ${s.goldText}`}>{all.length > 0 ? all.length : "∞"}</div>
              <div className={s.sealLabel}>{all.length > 0 ? "Inducted" : "Seats open"}</div>
            </div>
          </div>
        </section>

        <div className="px-5">
          <nav className={s.index} aria-label="Hall of Fame categories">
            {CATEGORIES.map((c) => {
              const n = byCat(c.key).length;
              return (
                <a key={c.key} href={`#${c.key}`} className={s.indexItem}>
                  <small>{c.achievement}</small>
                  <strong>{c.title}</strong>
                  <span>{n > 0 ? `${n} inducted` : "Awaiting first"}</span>
                </a>
              );
            })}
          </nav>

          {CATEGORIES.map((c) => {
            const items = byCat(c.key);
            // Empty categories show a full row of reserved seats; otherwise seats fill out the last row.
            const seats = items.length === 0 ? 3 : (3 - (items.length % 3)) % 3;
            return (
              <section key={c.key} id={c.key} className={s.section}>
                <div className={s.sectionHead}>
                  <span className={s.emblem}>
                    <Emblem cat={c} />
                  </span>
                  <div>
                    <h2 className={s.sectionTitle}>
                      <span className={s.goldText}>{c.title}</span>
                      <span className={s.badge}>{c.achievement}</span>
                    </h2>
                    <p className={s.sectionBlurb}>{c.blurb}</p>
                  </div>
                </div>
                <div className={s.grid}>
                  {items.map((item) => (
                    <InducteeCard key={`${item.channel}-${item.date}`} item={item} cat={c} />
                  ))}
                  {Array.from({ length: seats }, (_, n) => (
                    <EmptySeat key={n} cat={c} n={n} />
                  ))}
                </div>
              </section>
            );
          })}

          <div className={s.divider}>
            <Diamond />
          </div>

          <section className={s.path} aria-label="The path to the Crown">
            <div className={s.step}>
              <h3>Meet the requirements</h3>
              <p>1,000 subscribers plus 4,000 public watch hours in 12 months, or 10M Shorts views in 90 days.</p>
              <a href="/tools/ypp-eligibility-checker">Check your channel →</a>
            </div>
            <div className={s.step}>
              <h3>Get approved</h3>
              <p>Apply for the YouTube Partner Program. YouTube reviews your channel for original, policy-safe content.</p>
              <a href="/youtube-updates">Stay compliant →</a>
            </div>
            <div className={s.step}>
              <h3>Take the Crown</h3>
              <p>Turn on ads and start earning. Then send us your screenshot so we can add you to the Hall.</p>
              <a href={NOMINATE_URL} target="_blank" rel="noopener noreferrer">
                Nominate your channel →
              </a>
            </div>
          </section>

          <section className={s.closing}>
            <div className={s.closingBody}>
              <Crown id="closing-crown" className={s.crown} />
              <h2>
                Your name <span className={s.goldText}>belongs here.</span>
              </h2>
              <p>
                Whether you need watch hours, subscribers or a full faceless AI channel built for you, ViralMoniPoint
                helps you reach monetization the right way.
              </p>
              <div className={s.heroActions}>
                <a className={s.btnGold} href={PACKAGES_URL}>
                  See our packages
                </a>
                <a className={s.btnGhost} href="/#contact">
                  Talk to the team
                </a>
              </div>
            </div>
          </section>

          <p className={`${s.note} pb-20`}>
            Channels are listed with their owners&apos; permission. Milestones are verified from YouTube Studio
            screenshots before they&apos;re added.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

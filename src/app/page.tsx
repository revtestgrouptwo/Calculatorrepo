import Link from "next/link";

import { ArrowUpRight, CheckIcon, CrossMark } from "@/components/icons";
import { SiteHeader } from "@/components/site-header";

const features = [
  [
    "01",
    "Faith first",
    "Your denomination, church life, and the values you practise are part of the introduction — not an afterthought.",
  ],
  [
    "02",
    "Room for family",
    "Share the context that matters to your family while keeping the journey, choices, and conversations yours.",
  ],
  [
    "03",
    "A considered start",
    "No noisy swiping. Just thoughtful profiles, clear intentions, and a safer way to begin a conversation.",
  ],
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div>
            <div className="eyebrow">For Christian singles across India</div>
            <h1>
              A good beginning deserves <em>intention.</em>
            </h1>
            <p className="hero-copy">
              Vachan brings faith-led people together for introductions that
              feel personal, respectful, and ready for something real.
            </p>
            <div className="hero-actions">
              <Link href="/join" className="primary-button">
                Create your profile <ArrowUpRight width={16} height={16} />
              </Link>
              <a href="#story" className="text-link">
                Why Vachan ↓
              </a>
            </div>
            <p className="hero-note">
              A community built on faith, family, and a future together.
            </p>
          </div>
          <div
            className="hero-collage"
            aria-label="A collage of people and community"
          >
            <div className="hero-photo one" />
            <div className="hero-photo two" />
            <div className="hero-photo three" />
            <div className="hero-seal">
              <CrossMark width={22} height={22} />
              <span>
                thoughtful
                <br />
                introductions
              </span>
            </div>
          </div>
        </section>
        <section className="story-band" id="story">
          <div className="story-grid">
            <h2>More than a biodata. A story worth knowing.</h2>
            <p>
              For generations, Christian families in India have believed in
              introductions shaped by trust. Vachan carries that care into a
              modern space — giving you the confidence to be seen for your
              faith, your character, and the life you hope to build.
              <br />
              <br />
              <span className="eyebrow" style={{ color: "#e5b977" }}>
                Built with care for your community
              </span>
            </p>
          </div>
        </section>
        <section className="section" id="safety">
          <div className="section-heading">
            <div className="eyebrow">The Vachan promise</div>
            <h2>Choose a beginning that feels like you.</h2>
            <p>
              Take your time. Be clear about what matters. Meet people who are
              here with the same seriousness.
            </p>
          </div>
          <div className="feature-grid">
            {features.map(([number, title, copy]) => (
              <article className="feature-card" key={number}>
                <span className="feature-number">{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <div className="hero-actions" style={{ marginTop: "45px" }}>
            <Link href="/discover" className="secondary-button">
              Browse introductions <ArrowUpRight width={16} height={16} />
            </Link>
            <span className="hero-note" style={{ marginTop: 0 }}>
              <CheckIcon
                width={14}
                height={14}
                style={{ verticalAlign: "middle", marginRight: 5 }}
              />{" "}
              Profiles are verified before they are featured
            </span>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <span>© 2026 Vachan</span>
          <span>Faith-led. Family-aware. India-wide.</span>
        </div>
      </footer>
    </>
  );
}

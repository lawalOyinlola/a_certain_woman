import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { Reveal } from "@/components/site/reveal";
import { CrownCircle } from "@/components/site/crown-circle";
import { ArrowRight } from "@/components/site/icons";
import { Button } from "@/components/ui/button";
import { contact, contactHref, mailtoHref, siteUrl } from "@/config/site";
import {
  BECOMING_HER,
  THEMES,
  applicationsOverride,
} from "@/lib/data/becoming-her";
import {
  ApplyAction,
  JourneyHeadline,
  JourneySlip,
  WhileOpen,
} from "@/components/becoming-her/live";
import { Film } from "@/components/becoming-her/film";
import { FILMS, filmSrc, filmStill } from "@/lib/data/becoming-her-films";
import { BecomingHerMotion } from "./motion";

// Hourly, so a cached page is never more than an hour behind the dates. The
// date-driven parts also update in the browser (see ./live.tsx).
export const revalidate = 3600;

const TITLE = "BecomingHER: The Crown Circle";
const DESCRIPTION =
  "A free, faith-based mentorship programme for 20 girls and young women aged 14–21 in Freetown. Six Saturdays, January to March 2027, on identity, wellbeing, boundaries, digital safety and leadership.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: BECOMING_HER.path },
  openGraph: {
    title: `${TITLE} | A Certain Woman`,
    description: `${BECOMING_HER.tagline} 20 places for ages 14–21 in Freetown, January to March 2027. Free to apply and to take part.`,
    url: BECOMING_HER.path,
  },
  twitter: {
    title: `${TITLE} | A Certain Woman`,
    description: `${BECOMING_HER.tagline} A free mentorship programme for girls and young women in Freetown.`,
  },
};

const FAQS = [
  {
    q: "Who can apply?",
    a: "Girls and young women aged 14 to 21 in Freetown. No school nomination is needed. There are twenty places, so applying does not guarantee one.",
  },
  {
    q: "Does it cost anything?",
    a: "No. It is free to apply and free to take part.",
  },
  {
    q: "Who gives consent?",
    a: "Under 18, a parent or guardian consents alongside the participant. From 18, she consents for herself.",
  },
  {
    q: "What will families be told?",
    a: "Before enrolment: the session schedule, the venue, how we will communicate, and how to raise a concern.",
  },
  {
    q: "Is this counselling?",
    a: "No. It is mentorship and learning. It does not replace professional counselling or specialist care.",
  },
  {
    q: "What should she have ready?",
    a: "Her date of birth and area, a phone number that is safe for us to use, and short answers about why she wants to join and what she hopes to learn. Under 18, also a parent or guardian's name and number.",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const filmsLd = {
  "@context": "https://schema.org",
  "@graph": Object.values(FILMS).map((f) => ({
    "@type": "VideoObject",
    name: `${f.title} | BecomingHER`,
    description: f.body,
    thumbnailUrl: `${siteUrl}${filmStill(f.id)}`,
    contentUrl: `${siteUrl}${filmSrc(f.id)}`,
    uploadDate: "2026-12-02",
    duration: `PT${Math.floor(f.seconds / 60)}M${f.seconds % 60}S`,
  })),
};

const PARTNER_HREF = contactHref({
  reason: "Partner / Sponsor",
  prefill:
    "I would like to support BecomingHER: The Crown Circle by sharing the opportunity, sponsoring, or giving in-kind support.",
});

const BELIEF = "She does not need every answer, or the loudest voice in the room.";

/**
 * The time this render happened, to the minute (the browser clock in
 * ./live.tsx rounds the same way). Reading the clock here is intended: the
 * page is regenerated hourly, and the browser corrects it after hydration.
 */
function renderMinute(): number {
  return Math.floor(Date.now() / 60_000) * 60_000;
}

/** A photograph that moves inside its frame as the page scrolls. */
function Photo({
  src,
  alt,
  caption,
  ratio,
  sizes,
  drift = 6,
  className,
}: {
  src: string;
  alt: string;
  caption: string;
  ratio: string;
  sizes: string;
  drift?: number;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className={`acw-bh-frame ${ratio}`}>
        <div className="acw-bh-frame-inner" data-bh-parallax={drift}>
          <Image src={src} alt={alt} fill sizes={sizes} />
        </div>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function BecomingHerPage() {
  const serverNow = renderMinute();
  const override = applicationsOverride();

  return (
    <>
      <Nav />
      <BecomingHerMotion />
      <main id="top">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(filmsLd) }}
        />

        {/* ───────── Hero: the name, set large ───────── */}
        <section className="acw-bh-hero">
          <div className="acw-bh-hero-mark">
            <h1 className="acw-bh-title" aria-label="BecomingHER: The Crown Circle">
              <span className="acw-bh-line" data-bh-line="1">
                <span>Becoming</span>
              </span>
              <span className="acw-bh-line acw-bh-line--right" data-bh-line="2">
                <span className="acw-bh-hero-ring-wrap" data-bh-ring>
                  <CrownCircle decorative className="acw-bh-hero-ring" />
                </span>
                <span>
                  <em>HER</em>
                </span>
              </span>
            </h1>
            <p className="acw-bh-subtitle" aria-hidden>
              The Crown Circle
            </p>
          </div>

          <div className="acw-bh-hero-foot">
            <div className="acw-bh-hero-copy">
              <p className="acw-bh-lede">
                Her worth is already hers. Her journey is <em>becoming.</em>
              </p>
              <p className="acw-bh-hero-facts">
                Free for twenty girls and young women aged 14–21. Freetown,
                January to March 2027.
              </p>
            </div>
            <ApplyAction serverNow={serverNow} override={override} withNote />
          </div>
        </section>

        {/* ───────── The founder, and nothing else on the screen ───────── */}
        <section className="acw-bh-heart" aria-label={FILMS.heart.title}>
          <Reveal batch>
            <div data-reveal>
              <Film
                film={FILMS.heart}
                sizes="(min-width: 768px) 960px, 100vw"
                className="acw-bh-film--aside"
              />
            </div>
          </Reveal>
        </section>

        {/* ───────── What it is ───────── */}
        <section id="about" className="acw-bh-intro">
          <Reveal batch stagger={0.08} className="acw-bh-grid">
            <div data-reveal className="acw-bh-intro-photo">
              <Photo
                src="/media/ACW_launch/KCS_3750.avif"
                alt="A young woman in a white T-shirt reads from a card into a microphone, beside a column of white flowers."
                caption="Our launch in Freetown, February 2026."
                ratio="aspect-[4/5]"
                sizes="(min-width: 768px) 40vw, 100vw"
              />
            </div>
            <div data-reveal className="acw-bh-intro-copy">
              <h2 className="acw-page-h2">
                A circle for her <em>becoming.</em>
              </h2>
              <p>
                Six Saturdays to explore who she is, use her voice and shape a
                project for her community. Grounded in faith.
              </p>
            </div>
          </Reveal>
        </section>

        {/* ───────── The belief: pinned while the words light up ───────── */}
        <section className="acw-bh-field">
          <div className="acw-bh-field-inner">
            <p className="acw-bh-field-note">
              {BELIEF.split(" ").map((word, i) => (
                <span key={i} data-bh-word>
                  {word}{" "}
                </span>
              ))}
            </p>
            <p className="acw-bh-field-phrase" data-bh-phrase>
              <span>
                <span>Her worth</span>
              </span>
              <span>
                <span>
                  <em>comes first.</em>
                </span>
              </span>
            </p>
          </div>
        </section>

        {/* ───────── What she will explore ───────── */}
        <section id="explore" className="acw-bh-themes">
          <Reveal batch stagger={0.06} className="acw-bh-grid">
            <h2 data-reveal className="acw-page-h2 acw-bh-themes-title">
              Six Saturdays, <br className="md:hidden" />
              six <em>conversations.</em>
            </h2>
            <div data-reveal className="acw-bh-themes-film">
              <Film film={FILMS.learn} sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
            <ul className="acw-bh-theme-list">
              {THEMES.map((t) => (
                <li key={t.title} data-reveal>
                  {t.title}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* ───────── One photograph, edge to edge ───────── */}
        <figure className="acw-bh-wide">
          <div className="acw-bh-frame">
            <div className="acw-bh-frame-inner" data-bh-parallax={5}>
              <Image
                src="/media/ACW_launch/KCS_3738.avif"
                alt="A teenage girl with braided hair, in a red A Certain Woman T-shirt, listens from a table set with white flowers."
                fill
                sizes="100vw"
              />
            </div>
          </div>
        </figure>

        {/* ───────── Who will be in the room with her ───────── */}
        <section id="team" className="acw-bh-team">
          <Reveal batch stagger={0.1}>
            <h2 data-reveal className="acw-page-h2">
              Who walks <em>with her.</em>
            </h2>
            <p data-reveal>Seven people, one of them our safeguarding lead.</p>
            <div data-reveal className="acw-bh-team-film">
              <Film
                film={FILMS.team}
                sizes="(min-width: 1024px) 960px, 100vw"
                caption={false}
              />
            </div>
          </Reveal>
        </section>

        {/* ───────── The journey, worked out from today's date ───────── */}
        <section id="journey" className="acw-bh-journey">
          <Reveal batch stagger={0.1} className="acw-bh-grid">
            <div data-reveal className="acw-bh-journey-copy">
              <h2 className="acw-page-h2">
                Where the circle is <em>today.</em>
              </h2>
              <JourneyHeadline serverNow={serverNow} />
              <ApplyAction
                serverNow={serverNow}
                override={override}
                className="acw-bh-journey-action"
              />
            </div>
            <div data-reveal className="acw-bh-journey-slip">
              <JourneySlip serverNow={serverNow} />
            </div>
          </Reveal>
        </section>

        {/* ───────── Families: the film, and answers on request ───────── */}
        <section id="families" className="acw-bh-faq">
          <Reveal batch stagger={0.06} className="acw-bh-grid">
            <div data-reveal className="acw-bh-faq-film">
              <Film film={FILMS.families} sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
            <div data-reveal className="acw-bh-faq-list">
              <h2 className="sr-only">Questions from families</h2>
              {FAQS.map((f) => (
                <details key={f.q} name="bh-faq">
                  <summary>
                    {f.q}
                    <svg viewBox="0 0 20 20" aria-hidden>
                      <path d="M10 3v14M3 10h14" />
                    </svg>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ───────── How to apply (the form itself is on /contact) ───────── */}
        <section id="apply" className="acw-bh-apply">
          <div className="acw-bh-grid">
            <div className="acw-bh-apply-copy">
              <h2>
                How to <em>apply.</em>
              </h2>
              <p>
                About ten minutes. Honest words matter more than polished
                English.
              </p>
              <ApplyAction
                serverNow={serverNow}
                override={override}
                inGuide
                className="acw-bh-guide-action"
              />
            </div>
            <WhileOpen serverNow={serverNow} override={override}>
              <Film
                film={FILMS.apply}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="acw-bh-apply-film"
              />
            </WhileOpen>
          </div>
        </section>

        {/* ───────── Help and partners, each with a clear action ───────── */}
        <section className="acw-bh-contact" aria-label="Help and partnerships">
          <div className="acw-bh-contact-row">
            <div>
              <p className="acw-bh-contact-big">Need a hand?</p>
              <p className="acw-bh-contact-small">
                For a paper form or a private conversation, write to{" "}
                <a href={mailtoHref}>{contact.email}</a>.
              </p>
            </div>
            <Button asChild variant="editorialOutline" size="pill" className="acw-bh-press">
              <a href={mailtoHref}>Email the team</a>
            </Button>
          </div>
          <div className="acw-bh-contact-row">
            <div>
              <p className="acw-bh-contact-big">Help make it possible.</p>
              <p className="acw-bh-contact-small">
                Share it, sponsor it, or support delivery.
              </p>
            </div>
            <Button asChild variant="editorial" size="pill" className="acw-bh-press">
              <Link href={PARTNER_HREF}>
                Partner with us <ArrowRight />
              </Link>
            </Button>
          </div>
          {/* The footer's "A Certain Woman." lockup finishes this sentence. */}
          <p className="acw-bh-contact-close">Not just a woman.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}

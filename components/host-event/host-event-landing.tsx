import Link from "next/link"
import { Footer } from "@/components/layout/footer"
import { InquiryForm } from "@/components/host-event/inquiry-form"
import { InteriorHeroText } from "@/components/shared/interior-hero-text"
import { VenuePhotoImg } from "@/components/shared/venue-photo-img"
import { DEFAULT_HOST_EVENT_INTRO } from "@/lib/content-defaults"
import {
  HOST_EVENT_CATEGORIES,
  type HostEventPageContent,
  type HostEventSection,
} from "@/lib/host-event-pages"
import { resolveHostEventVenueStats } from "@/lib/host-event-venue-stats"
import { getLayoutSingletons } from "@/lib/sanity/layout-singletons"
import { HOST_EVENT_PATH } from "@/lib/site-routes"
import { getSiteUrl } from "@/lib/site-url"
import { VENUE_PHOTOS, type VenuePhoto } from "@/lib/venue-photos"

const HOST_EVENT_PHOTOS = [
  VENUE_PHOTOS.barFull,
  VENUE_PHOTOS.barCrowd,
  VENUE_PHOTOS.wineShelf,
  VENUE_PHOTOS.djBooth,
] as const

/** Later room photos than the June opening-day home hero. One per page. */
const HOST_EVENT_HEROES: Record<string, string> = {
  hub: "/images/about/12-full-booth.jpg",
  weddings: VENUE_PHOTOS.barCrowd.src,
  corporate: "/images/about/18-browsing-corner.jpg",
  birthdays: "/images/about/13-night-crowd.jpg",
  "welcome-party": VENUE_PHOTOS.barFull.src,
  bachelorette: VENUE_PHOTOS.djBooth.src,
  "listening-party": VENUE_PHOTOS.browsingRecords.src,
}

const COMPACT_HERO_TITLE_CLASS =
  "font-display mb-3.5 text-[clamp(32px,4.6vw,54px)] leading-[1.02] text-cream"

const H2_CLASS =
  "font-display text-[clamp(32px,4vw,48px)] leading-[1.05] text-coal"

const features = [
  {
    title: "Vinyl Library",
    description:
      "Full access to our curated record collection. Bring your own or pick from ours; we'll spin what you choose.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="12" r="3"/>
        <circle cx="12" cy="12" r="0.5" fill="currentColor"/>
      </svg>
    ),
  },
  {
    title: "Bar Service",
    description: "A rotating selection of wines, beers, and zero-proof options served by our team. Custom drink menus available on request.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M8 2 L16 2 L16 6 C16 8 14.5 9 14 11 L14 21 L10 21 L10 11 C9.5 9 8 8 8 6 Z"/>
        <line x1="10" y1="13" x2="14" y2="13"/>
      </svg>
    ),
  },
  {
    title: "Sound System",
    description: "High-end turntables, amplifiers, and speakers. Music played the way it was meant to be heard.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M3 12 C3 6 8 4 12 4 C16 4 21 6 21 12 C21 18 16 20 12 20 C8 20 3 18 3 12 Z"/>
        <path d="M9 9 L15 9 M9 13 L15 13"/>
      </svg>
    ),
  },
  {
    title: "Lighting",
    description: "Warm, dimmable pendant lighting throughout the venue. Mood comes standard.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <circle cx="12" cy="6" r="2"/>
        <path d="M12 8 L12 22 M12 14 L8 18 M12 14 L16 18"/>
      </svg>
    ),
  },
  {
    title: "Flexible Layout",
    description:
      "Bar seating, lounge areas, and standing room: we configure the space to fit your event.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <rect x="4" y="6" width="16" height="14" rx="1"/>
        <path d="M8 6 V4 M16 6 V4 M4 12 H20"/>
      </svg>
    ),
  },
  {
    title: "Personal Touch",
    description:
      "Our team works with you to make every detail right, from playlists to drink pairings.",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M12 2 L15 8 L22 9 L17 14 L18 21 L12 17 L6 21 L7 14 L2 9 L9 8 Z"/>
      </svg>
    ),
  },
]

function jsonScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

function HostEventJsonLd({ page }: { page: HostEventPageContent }) {
  const siteUrl = getSiteUrl()
  const pageUrl = `${siteUrl}${page.path}`
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.serviceName,
    serviceType: page.serviceType,
    description: page.seo.description,
    url: pageUrl,
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: [
      { "@type": "City", name: "Solvang" },
      { "@type": "AdministrativeArea", name: "Santa Ynez Valley" },
      { "@type": "AdministrativeArea", name: "Santa Barbara County" },
    ],
  }
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: pageUrl,
    mainEntity: page.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonScript(service) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonScript(faq) }}
      />
    </>
  )
}

function PagePhoto({
  photo,
  priority = false,
}: {
  photo: VenuePhoto
  priority?: boolean
}) {
  return (
    <figure className="my-12 sm:my-16">
      <VenuePhotoImg
        photo={photo}
        priority={priority}
        sizes="(max-width: 820px) 100vw, 820px"
        className="h-auto w-full"
      />
    </figure>
  )
}

function ParagraphCopy({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g)
  return parts.map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!link) return part
    return (
      <Link
        key={`${link[2]}-${index}`}
        href={link[2]}
        className="text-orange underline decoration-orange/40 underline-offset-4 transition-colors hover:decoration-orange"
      >
        {link[1]}
      </Link>
    )
  })
}

function SectionBlock({ section }: { section: HostEventSection }) {
  return (
    <div className="py-10 text-left first:pt-0 last:pb-0">
      <h2 className={`${H2_CLASS} mb-6`}>
        {section.titleLead}{" "}
        <em className="not-italic text-orange">{section.titleAccent}</em>
      </h2>
      <div className="mb-6 h-0.5 w-12 bg-orange" />
      {section.paragraphs.map((paragraph) => (
        <p
          key={paragraph}
          className="font-body mb-4 text-[15px] font-normal leading-relaxed text-coal/85 last:mb-0"
        >
          <ParagraphCopy text={paragraph} />
        </p>
      ))}
    </div>
  )
}

export async function HostEventLanding({ page }: { page: HostEventPageContent }) {
  const layout = await getLayoutSingletons()
  const pageHeroUrl = HOST_EVENT_HEROES[page.slug ?? "hub"]
  const venueStats = resolveHostEventVenueStats(layout.host)
  const intro =
    page.intro?.trim() ||
    layout.host?.introBlurb?.trim() ||
    DEFAULT_HOST_EVENT_INTRO

  return (
    <>
      <HostEventJsonLd page={page} />
      <main>
        <section className="relative flex min-h-[50vh] items-end overflow-hidden px-4 pb-14 pt-page-hero sm:min-h-[55vh] sm:px-6 sm:pb-16 md:px-10 md:pb-[4.5rem] lg:px-12">
          <div
            className="interior-hero-photo interior-hero-drift absolute inset-0 z-0"
            style={{ backgroundImage: `url('${pageHeroUrl}')` }}
          >
            <div className="interior-hero-scrim" aria-hidden />
          </div>
          <InteriorHeroText
            titleClassName={page.compactHero ? COMPACT_HERO_TITLE_CLASS : undefined}
          >
            {page.heroTitleLead}{" "}
            <em className="not-italic text-orange">{page.heroTitleAccent}</em>
          </InteriorHeroText>
        </section>

        <section className="bg-coal px-4 py-20 text-cream sm:px-6 sm:py-24 md:px-10 md:py-28 lg:px-12">
          <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-20">
            <div>
              <h2 className="font-display mb-6 text-[clamp(34px,4.5vw,52px)] leading-[1.05] text-cream">
                Built for <em className="not-italic text-orange">Listening</em>
              </h2>
              <div className="mb-6 h-0.5 w-12 bg-orange" />
              <p className="font-body text-[15px] font-normal leading-relaxed text-cream/85">
                {page.slug
                  ? page.cardBlurb
                  : "A vinyl bar and lounge purpose-built for slow nights and good company. Backlit shelves of records, vintage hi-fi gear, leather seating, and warm pendant lighting, with every detail tuned for atmosphere."}
              </p>
              <a
                href="#host-event-inquiry-section"
                className="mt-8 inline-flex min-h-11 items-center justify-center bg-orange px-8 py-3.5 font-label text-[11px] tracking-[0.28em] text-cream uppercase transition-colors hover:bg-spanish"
              >
                Inquire About Your Event
              </a>
            </div>

            <div className="grid grid-cols-2 gap-0.5">
              {venueStats.map((stat, idx) => (
                <div key={`venue-stat-${idx}`} className="border border-cream/8 bg-cream/4 px-6 py-8 text-center">
                  <p className="font-display mb-2 text-[clamp(32px,4vw,48px)] leading-none text-orange">
                    {stat.value}
                  </p>
                  <p className="font-label text-[9px] tracking-[0.35em] text-cream/70 uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {page.slug ? null : (
          <section className="bg-cream px-4 py-16 sm:px-6 sm:py-20 md:px-10 md:py-24 lg:px-12">
            <div className="mx-auto max-w-[1100px]">
              <div className="mb-10 text-center sm:mb-12">
                <h2 className="font-display mb-6 text-[clamp(34px,4.5vw,52px)] leading-[1.05] text-coal">
                  Plan by <em className="not-italic text-orange">Occasion</em>
                </h2>
                <div className="mx-auto mb-6 h-0.5 w-12 bg-orange" />
              </div>
              <ul className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
                {HOST_EVENT_CATEGORIES.map((item) => (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      className="block h-full border-t-2 border-orange bg-coal/4 px-5 py-8 transition-transform duration-300 hover:-translate-y-1 sm:px-7 sm:py-9"
                    >
                      <h3 className="font-display mb-2.5 text-xl text-coal">{item.cardTitle}</h3>
                      <div className="mb-3.5 h-px w-6 bg-orange" />
                      <p className="font-body text-[13px] leading-relaxed text-coal/75">
                        {item.cardBlurb}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="mx-auto max-w-[820px] px-4 py-20 sm:px-6 sm:py-24 md:px-10 md:py-28 lg:px-12">
          {page.slug ? (
            <nav
              aria-label="Breadcrumb"
              className="font-label mb-8 text-center text-[10px] tracking-[0.28em] text-coal/55 uppercase"
            >
              <Link
                href={HOST_EVENT_PATH}
                className="text-orange underline decoration-orange/40 underline-offset-4 transition-colors hover:decoration-orange"
              >
                Host Your Event
              </Link>
              <span className="mx-2 text-coal/35" aria-hidden>
                /
              </span>
              <span className="text-coal/80">{page.cardTitle}</span>
            </nav>
          ) : null}
          <div className="text-center">
            <h2 className="font-display mb-6 text-[clamp(34px,4.5vw,52px)] leading-[1.05] text-coal">
              {page.introTitleLead}{" "}
              <em className="not-italic text-orange">{page.introTitleAccent}</em>
              {page.introTitleTail ? <> {page.introTitleTail}</> : null}
            </h2>
            <div className="mx-auto mb-6 h-0.5 w-12 bg-orange" />
            <p className="font-body mx-auto max-w-[640px] text-base font-normal leading-relaxed text-coal/85">
              {intro}
            </p>
          </div>
          <PagePhoto photo={HOST_EVENT_PHOTOS[0]} priority />
          {page.sections.length > 0 ? (
            <div className="border-t border-coal/10 pt-12 text-left">
              {page.sections.map((section, index) => (
                <div key={section.titleLead}>
                  <SectionBlock section={section} />
                  {HOST_EVENT_PHOTOS[index + 1] ? (
                    <PagePhoto photo={HOST_EVENT_PHOTOS[index + 1]} />
                  ) : null}
                </div>
              ))}
            </div>
          ) : null}
        </section>

        <section className="mx-auto max-w-[1100px] px-4 py-20 sm:px-6 sm:py-24 md:px-10 md:py-28 lg:px-12">
          <div className="mb-12 text-center sm:mb-14 md:mb-16">
            <h2 className="font-display mb-6 text-[clamp(34px,4.5vw,52px)] leading-[1.05] text-coal">
              Everything You <em className="not-italic text-orange">Need</em>
            </h2>
            <div className="mx-auto mb-6 h-0.5 w-12 bg-orange" />
            <p className="font-body mx-auto max-w-[560px] text-[15px] font-normal leading-relaxed text-coal/85">
              Each booking comes with the full Analogue Room experience.
            </p>
          </div>

          <PagePhoto photo={HOST_EVENT_PHOTOS[3]} />

          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="border-t-2 border-orange bg-coal/4 px-5 py-8 transition-transform duration-300 hover:-translate-y-1 sm:px-7 sm:py-9">
                <div className="mb-5 text-orange">{feature.icon}</div>
                <h3 className="font-display mb-2.5 text-xl text-coal">{feature.title}</h3>
                <div className="mb-3.5 h-px w-6 bg-orange" />
                <p className="font-body text-[13px] leading-relaxed text-coal/75">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-cream px-4 py-20 text-coal sm:px-6 sm:py-24 md:px-10 md:py-28 lg:px-12">
          <div className="mx-auto max-w-[720px]">
            <h2 className="font-display mb-6 text-[clamp(32px,4vw,46px)] leading-[1.05] text-coal">
              Frequently Asked <em className="not-italic text-orange">Questions</em>
            </h2>
            <div className="mb-8 h-0.5 w-12 bg-orange" />
            <dl className="divide-y divide-coal/12 border-t border-coal/12">
              {page.faqs.map((item) => (
                <div key={item.question} className="py-5">
                  <dt className="font-display text-[17px] leading-snug text-coal sm:text-[18px]">
                    {item.question}
                  </dt>
                  <dd className="font-body mt-2 text-[15px] leading-relaxed text-coal/80">
                    {item.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-earth px-4 py-20 sm:px-6 sm:py-24 md:px-10 md:py-28 lg:px-12">
          <div
            id="host-event-inquiry-section"
            className="mx-auto w-full min-w-0 max-w-[760px] scroll-mt-28 border border-cream/10 bg-cream/4 px-4 py-10 sm:scroll-mt-32 sm:px-8 sm:py-12 md:px-10 md:py-14 lg:scroll-mt-36 lg:px-12"
          >
            <div className="mb-8 text-center">
              <h2 className="font-display mb-6 text-[clamp(28px,4vw,42px)] leading-[1.05] text-cream">
                {page.inquiryTitleLead}{" "}
                <em className="not-italic text-orange">{page.inquiryTitleAccent}</em>
              </h2>
              <div className="mx-auto mb-6 h-0.5 w-12 bg-orange" />
              <p className="font-body mx-auto max-w-[480px] text-[15px] font-normal leading-relaxed text-cream/70">
                {page.inquiryNote}
              </p>
            </div>
            <InquiryForm
              key={page.eventType ?? "hub"}
              defaultEventType={page.eventType ?? ""}
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

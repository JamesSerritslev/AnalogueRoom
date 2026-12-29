import type { Metadata } from "next"
import Link from "next/link"
import { Footer } from "@/components/layout/footer"
import { CoverPhotoImg, VenuePhotoImg } from "@/components/shared/venue-photo-img"
import { TrackedDirectionsLink } from "@/components/shared/tracked-links"
import { buildPageMetadata } from "@/lib/page-metadata"
import { DRINKS_MENU_PATH, FOOD_MENU_PATH, NEW_YEARS_SOLVANG_PATH } from "@/lib/site-routes"
import { getSiteUrl } from "@/lib/site-url"
import {
  VENUE_ADDRESS_SINGLE_LINE,
  VENUE_NAME,
  VENUE_PHONE_DISPLAY,
  getVenuePhoneTelHref,
} from "@/lib/venue-location"
import {
  getNewYearsDayHours,
  getNewYearsEveHours,
} from "@/lib/venue-hours"
import { VENUE_PHOTOS } from "@/lib/venue-photos"
import { DEFAULT_HOURS } from "@/lib/content-defaults"

export const revalidate = 3600

const EVE_YEAR = 2026
const PUBLISHED = "2026-12-28"
const PAGE_TITLE = "New Year's in Solvang · Analogue Room Open Late"
const PAGE_DESCRIPTION =
  "Analogue Room is open late on New Year's Eve in Solvang, with records, drinks, and pizza at 1693 Mission Drive."

const OG_PHOTO = {
  url: VENUE_PHOTOS.barNight.src,
  width: VENUE_PHOTOS.barNight.width,
  height: VENUE_PHOTOS.barNight.height,
  type: "image/jpeg" as const,
  alt: VENUE_PHOTOS.barNight.alt,
}

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: NEW_YEARS_SOLVANG_PATH,
  ogType: "article",
  ogImage: OG_PHOTO,
  publishedTime: `${PUBLISHED}T12:00:00-08:00`,
  modifiedTime: `${PUBLISHED}T12:00:00-08:00`,
})

const LINK_CLASS =
  "text-orange underline decoration-orange/40 underline-offset-4 transition-colors hover:decoration-orange"

const H2_CLASS =
  "font-display mb-3 mt-12 text-[clamp(26px,3.4vw,36px)] leading-[1.08] text-coal first:mt-0"

const P_CLASS = "font-body mb-4 text-[15px] leading-relaxed text-coal/85"

function BlogJsonLd({ pageUrl }: { pageUrl: string }) {
  const siteUrl = getSiteUrl()
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "New Year's in Solvang: open late at Analogue Room",
    description: PAGE_DESCRIPTION,
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    inLanguage: "en-US",
    mainEntityOfPage: pageUrl,
    image: [`${siteUrl}${VENUE_PHOTOS.barNight.src}`],
    author: {
      "@type": "Organization",
      name: VENUE_NAME,
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: VENUE_NAME,
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/icon-512.png`,
      },
    },
    about: "New Year's Eve at Analogue Room in Solvang",
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

function BreadcrumbJsonLd({ pageUrl }: { pageUrl: string }) {
  const siteUrl = getSiteUrl()
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "New Year's in Solvang",
        item: pageUrl,
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

function EventJsonLd({ pageUrl }: { pageUrl: string }) {
  const eve = getNewYearsEveHours(EVE_YEAR)
  const phone = getVenuePhoneTelHref()
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "New Year's Eve at Analogue Room",
    description:
      "Analogue Room is open late on New Year's Eve in Solvang with great music and drinks.",
    startDate: `${eve.dateIso}T${eve.opens}:00-08:00`,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    url: pageUrl,
    image: [`${getSiteUrl()}${VENUE_PHOTOS.barNight.src}`],
    location: {
      "@type": "Place",
      name: VENUE_NAME,
      address: {
        "@type": "PostalAddress",
        streetAddress: "1693 Mission Drive, Suite D2",
        addressLocality: "Solvang",
        addressRegion: "CA",
        postalCode: "93463",
        addressCountry: "US",
      },
    },
    organizer: {
      "@type": "Organization",
      name: VENUE_NAME,
      url: getSiteUrl(),
      ...(phone ? { telephone: phone } : {}),
    },
    offers: {
      "@type": "Offer",
      url: pageUrl,
      availability: "https://schema.org/InStock",
      price: "0",
      priceCurrency: "USD",
      validFrom: "2026-12-01",
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

export default function NewYearsInSolvangPage() {
  const siteUrl = getSiteUrl()
  const pageUrl = `${siteUrl}${NEW_YEARS_SOLVANG_PATH}`
  const phoneTel = getVenuePhoneTelHref()
  const eve = getNewYearsEveHours(EVE_YEAR)
  const newYearsDay = getNewYearsDayHours(EVE_YEAR)

  return (
    <>
      <main>
        <BlogJsonLd pageUrl={pageUrl} />
        <BreadcrumbJsonLd pageUrl={pageUrl} />
        <EventJsonLd pageUrl={pageUrl} />

        <section className="relative flex min-h-[58vh] items-end overflow-hidden px-4 pb-14 pt-page-hero sm:min-h-[64vh] sm:px-6 sm:pb-16 md:px-10 md:pb-[4.5rem] lg:px-12">
          <div className="absolute inset-0 z-0">
            <CoverPhotoImg
              photo={VENUE_PHOTOS.barNight}
              priority
              sizes="100vw"
              className="object-[center_42%]"
            />
            <div className="interior-hero-scrim" aria-hidden />
          </div>
          <div className="relative z-2 mx-auto w-full max-w-[920px]">
            <p className="font-label mb-4 text-[11px] tracking-[0.5em] text-orange uppercase">
              Journal · Analogue Room
            </p>
            <h1 className="font-display mb-3.5 text-[clamp(36px,6vw,68px)] leading-[1.05] text-cream">
              New Year&apos;s in{" "}
              <em className="not-italic text-orange">Solvang</em>
            </h1>
            <div className="mt-5 h-0.5 w-15 bg-orange" />
          </div>
        </section>

        <article className="mx-auto max-w-[720px] px-4 pb-16 pt-12 sm:px-6 sm:pb-20 md:px-10 md:pb-24 lg:px-12">
          <p className="font-body mb-6 text-[13px] tracking-[0.04em] text-coal/55">
            <time dateTime={PUBLISHED}>December 28, 2026</time>
            {" · "}
            Analogue Room
          </p>

          <p className={P_CLASS}>
            Analogue Room will stay open late on New Year&apos;s Eve, with
            records on the high-fidelity system through the night and wine or
            beer at the bar, plus focaccia pizza from the oven if you want
            something to eat.
          </p>
          <p className={P_CLASS}>
            For New Year&apos;s in Solvang, this vinyl lounge and wine bar on
            Mission Drive is a good place to land, and the room stays warm after
            most of downtown has gone quiet.
          </p>

          <div className="my-10 border border-coal/10 bg-parched/40 px-5 py-6 sm:px-7 sm:py-7">
            <p className="font-label mb-2 text-[10px] tracking-[0.35em] text-orange uppercase">
              Holiday hours
            </p>
            <h2 className="font-display mb-4 text-[clamp(26px,3.6vw,36px)] leading-[1.08] text-coal">
              New Year&apos;s Eve hours
            </h2>
            <dl className="space-y-3">
              <div className="flex flex-col gap-1 border-b border-coal/10 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                <dt className="font-body text-[15px] text-coal/80">
                  {eve.weekday}, December 31, {eve.year}
                </dt>
                <dd className="font-display text-[16px] text-coal">{eve.display}</dd>
              </div>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <dt className="font-body text-[15px] text-coal/80">
                  {newYearsDay.weekday}, January 1, {newYearsDay.year}
                </dt>
                <dd className="font-display text-[16px] italic text-coal/70">
                  {newYearsDay.display}
                </dd>
              </div>
            </dl>
            <p className="font-body mt-4 text-[14px] leading-relaxed text-coal/75">
              Regular {eve.weekday} hours are {eve.opensDisplay} to{" "}
              {eve.regularClosesDisplay}, and on New Year&apos;s Eve we open at{" "}
              {eve.opensDisplay} and stay open late, with walk-in seating and no
              ticket required.
            </p>
            <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center justify-center bg-orange px-7 py-3 font-label text-[11px] tracking-[0.28em] text-cream uppercase transition-colors hover:bg-spanish"
              >
                Analogue Room home
              </Link>
              <TrackedDirectionsLink
                placement="new_years_directions"
                className="font-label inline-flex min-h-11 items-center justify-center border border-coal px-6 py-3 text-[11px] tracking-[0.24em] text-coal uppercase transition-colors hover:bg-coal hover:text-cream"
              >
                Get directions
              </TrackedDirectionsLink>
            </div>
          </div>

          <div className="mb-10">
            <VenuePhotoImg
              photo={VENUE_PHOTOS.barFull}
              sizes="(max-width: 767px) 100vw, 720px"
              className="h-auto w-full"
            />
          </div>

          <h2 className={H2_CLASS}>Things to do in Solvang at night</h2>
          <p className={P_CLASS}>
            Downtown Solvang is easy to walk after dark, and many tasting rooms
            close early, so a night in town often means finding a room that
            still has music on.
          </p>
          <p className={P_CLASS}>
            At Analogue Room the night is built around records playing through
            the room, so you can sit with a glass and stay for the next side.
            Other nights this week are listed on the{" "}
            <Link href="/events" className={LINK_CLASS}>
              events calendar
            </Link>
            .
          </p>

          <div className="my-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <VenuePhotoImg
              photo={VENUE_PHOTOS.djBooth}
              sizes="(max-width: 767px) 100vw, 360px"
              className="h-auto w-full"
            />
            <VenuePhotoImg
              photo={VENUE_PHOTOS.nightCrowd}
              sizes="(max-width: 767px) 100vw, 360px"
              className="h-auto w-full"
            />
          </div>

          <h2 className={H2_CLASS}>Places open late on New Year&apos;s</h2>
          <p className={P_CLASS}>
            Our regular week already runs later than most of Mission Drive, and
            New Year&apos;s Eve runs later still, so you can come after dinner
            and count down with us to the new year.
          </p>

          <h2 className={H2_CLASS}>Regular hours</h2>
          <p className={P_CLASS}>
            These are the usual hours when no holiday applies.
          </p>
          <ul className="mb-6 border-t border-coal/12">
            {DEFAULT_HOURS.map((row) => (
              <li
                key={row.day}
                className="flex items-baseline justify-between gap-4 border-b border-coal/12 py-2.5"
              >
                <span className="font-body text-[14px] text-coal/80">{row.day}</span>
                <span className="font-body text-[14px] text-coal">{row.time}</span>
              </li>
            ))}
          </ul>
          <p className={P_CLASS}>
            Holiday hours override that regular week, with New Year&apos;s Eve
            open late and New Year&apos;s Day closed.
          </p>

          <div className="my-10">
            <VenuePhotoImg
              photo={VENUE_PHOTOS.analogueWine}
              sizes="(max-width: 767px) 100vw, 720px"
              className="h-auto w-full"
            />
          </div>

          <h2 className={H2_CLASS}>New Year&apos;s events and the room</h2>
          <p className={P_CLASS}>
            New Year&apos;s events in Solvang can be quiet, so spending the
            night at Analogue Room is a simple plan. Thursday is{" "}
            <Link href="/events/byov" className={LINK_CLASS}>
              Bring Your Own Vinyl
            </Link>
            , and if you bring a record you love we will spin it.
          </p>
          <p className={P_CLASS}>
            The bar pours local wine and craft beer, with zero-proof drinks on
            the list as well. You can browse the{" "}
            <Link href={DRINKS_MENU_PATH} className={LINK_CLASS}>
              wine and beer menu
            </Link>
            , and the{" "}
            <Link href={FOOD_MENU_PATH} className={LINK_CLASS}>
              pizza and salad menu
            </Link>{" "}
            is ready if you want food.
          </p>
          <div className="my-10">
            <VenuePhotoImg
              photo={VENUE_PHOTOS.pizzaTray}
              sizes="(max-width: 767px) 100vw, 720px"
              className="h-auto w-full"
            />
          </div>
          <p className={P_CLASS}>
            The room is a lounge for records and a careful pour, and you are
            welcome to stay for the music and another glass. We encourage you
            all to come check it out.
          </p>

          <div className="my-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <VenuePhotoImg
              photo={VENUE_PHOTOS.barCrowd}
              sizes="(max-width: 767px) 100vw, 360px"
              className="h-auto w-full"
            />
            <VenuePhotoImg
              photo={VENUE_PHOTOS.boothWine}
              sizes="(max-width: 767px) 100vw, 360px"
              className="h-auto w-full"
            />
          </div>

          <h2 className={H2_CLASS}>A hidden gem in Solvang</h2>
          <p className={P_CLASS}>
            Analogue Room is at {VENUE_ADDRESS_SINGLE_LINE} in Founder&apos;s
            Square. Phone:{" "}
            {phoneTel ? (
              <a href={phoneTel} className={LINK_CLASS}>
                {VENUE_PHONE_DISPLAY}
              </a>
            ) : (
              VENUE_PHONE_DISPLAY
            )}
            .
          </p>
          <p className={P_CLASS}>
            Come find us in Founder&apos;s Square, just a few steps from the
            Little Mermaid fountain down the hallway.{" "}
            <TrackedDirectionsLink
              placement="new_years_inline_directions"
              className={LINK_CLASS}
            >
              Get directions
            </TrackedDirectionsLink>{" "}
            when you are ready to come in.
          </p>

          <div className="mt-12 border-t border-coal/10 pt-8 text-center">
            <p className="font-body mb-5 text-[15px] leading-relaxed text-coal/80">
              Spend New Year&apos;s Eve at Analogue Room in Solvang, where we
              stay open late with music and drinks.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center justify-center bg-coal px-8 py-3.5 font-label text-[11px] tracking-[0.28em] text-cream uppercase transition-colors hover:bg-orange"
              >
                Back to home
              </Link>
              <TrackedDirectionsLink
                placement="new_years_footer_directions"
                className="font-label inline-flex min-h-11 items-center justify-center border border-coal px-6 py-3 text-[11px] tracking-[0.24em] text-coal uppercase transition-colors hover:bg-coal hover:text-cream"
              >
                Get directions
              </TrackedDirectionsLink>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}

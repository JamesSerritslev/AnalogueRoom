import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Footer } from "@/components/layout/footer"
import { TicketTailorWidget } from "@/components/events/ticket-tailor-widget"
import { VinIloMotion } from "@/components/events/vin-ilo-motion"
import { TrackedDirectionsLink } from "@/components/shared/tracked-links"
import { buildPageMetadata } from "@/lib/page-metadata"
import { VIN_ILO_PATH } from "@/lib/site-routes"
import { getSiteUrl } from "@/lib/site-url"
import {
  VENUE_ADDRESS_SINGLE_LINE,
  VENUE_NAME,
  VENUE_PHONE_DISPLAY,
  getVenuePhoneTelHref,
} from "@/lib/venue-location"

const PAGE_TITLE = "Vin-Ilo x Analogue Room · Chef Valerie Chique"
const PAGE_DESCRIPTION =
  "Vin-Ilo x Analogue Room with Chef Valerie Chique. One night and two seatings on Tuesday, January 19: a five-course menu and wine pairing. Ten seats each."

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Vin-Ilo",
    "chef pop-up Solvang",
    "Analogue Room",
    "Valerie Chique",
    "wine pairing dinner Solvang",
    "five course dinner Solvang",
  ],
  path: VIN_ILO_PATH,
})

const PINK = "#ffb9bb"
const INK = "#1c3410"
const BERRY = "#6b2e3c"
const PAPER = "#fff4f1"

const LINK_CLASS =
  "text-[#6b2e3c] underline decoration-[#6b2e3c]/40 underline-offset-4 transition-colors hover:decoration-[#6b2e3c]"

const P_CLASS = "font-body mb-4 text-[15px] leading-relaxed"

const CTA_CLASS =
  "inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-[#2c401b] px-10 py-3.5 font-label text-[11px] tracking-[0.32em] text-[#ffb9bb] uppercase transition-colors hover:bg-[#1c3410] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c401b]"

const POSTER = {
  src: "/images/events/vin-ilo-poster.png",
  width: 791,
  height: 1024,
  alt: "Vin-Ilo poster for a wine, vinyl, and dinner night at Analogue Room in Solvang on January 19",
} as const

const KITCHEN = {
  src: "/images/events/vin-ilo-kitchen.jpg",
  width: 826,
  height: 1024,
  alt: "Chef Valerie Chique plating dinner in the kitchen for Vin-Ilo at Analogue Room",
} as const

function EventJsonLd() {
  const siteUrl = getSiteUrl()
  const phone = getVenuePhoneTelHref()
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Vin-Ilo x Analogue Room with Chef Valerie Chique",
    description: PAGE_DESCRIPTION,
    startDate: "2027-01-19T17:00:00-08:00",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    url: `${siteUrl}${VIN_ILO_PATH}`,
    image: [`${siteUrl}${POSTER.src}`],
    performer: {
      "@type": "Person",
      name: "Valerie Chique",
    },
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
      url: siteUrl,
      ...(phone ? { telephone: phone } : {}),
    },
    offers: {
      "@type": "Offer",
      price: "85",
      priceCurrency: "USD",
      availability: "https://schema.org/LimitedAvailability",
      url: "https://www.tickettailor.com/all-tickets/analogueroom/?ref=website_widget",
      validFrom: "2026-12-17",
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

export default function VinIloPage() {
  const phoneTel = getVenuePhoneTelHref()

  return (
    <>
      <main style={{ backgroundColor: PINK, color: INK }}>
        <VinIloMotion />
        <EventJsonLd />
        <section className="relative flex h-svh flex-col px-0 pt-[4.5rem] sm:items-center sm:justify-center sm:px-4 sm:pt-[5.1rem] lg:pt-[5.85rem]">
          <h1 className="sr-only">
            Vin-Ilo x Analogue Room with Chef Valerie Chique
          </h1>
          <figure className="vin-ilo-poster-in flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden">
            <div className="vin-ilo-poster-frame relative w-fit max-h-[78svh] max-w-[88%] sm:max-h-full sm:max-w-full">
              <Image
                src={POSTER.src}
                alt={POSTER.alt}
                width={POSTER.width}
                height={POSTER.height}
                priority
                className="block h-auto w-auto max-h-[78svh] max-w-full sm:max-h-full"
                sizes="100vw"
              />
              <Image
                src="/images/events/vin-ilo-pour.png"
                alt=""
                width={842}
                height={707}
                priority
                aria-hidden
                className="pointer-events-none absolute h-auto w-[50%]"
                style={{ left: "47.8%", top: "61.5%" }}
              />
            </div>
          </figure>
          <div className="flex shrink-0 justify-center px-4 py-3 sm:pointer-events-none sm:absolute sm:inset-x-0 sm:bottom-4 sm:py-0">
            <a href="#tickets" className={`vin-ilo-cta-in pointer-events-auto ${CTA_CLASS}`}>
              Buy tickets
            </a>
          </div>
        </section>

        <section className="mx-auto max-w-[36rem] px-6 py-20 text-center sm:py-28">
          <p
            data-vin-scroll="wipe"
            className="font-display mb-8 text-[clamp(26px,3.6vw,40px)] leading-[1.2]"
          >
            Analogue Room is proud to present our first chef pop-up.
          </p>
          <p data-vin-scroll="mist" className={P_CLASS}>
            We are very excited to host Chef Valerie Chique for one night and
            two very special seatings, featuring a 5-course menu and a special
            curation of local and imported wines to pair by Analogue Room.
          </p>
          <p
            data-vin-scroll="stamp"
            className="font-display mt-10 text-[clamp(20px,2.6vw,28px)] leading-[1.35]"
          >
            Only 10 seats per seating.
            <br />
            One night. Two seatings.
          </p>
        </section>

        <section
          data-vin-scroll="panel"
          className="px-6 py-20 text-center sm:py-28"
          style={{ backgroundColor: INK, color: PINK }}
        >
          <p className="font-display text-[clamp(32px,5vw,56px)] leading-[1.05]">
            Tuesday, January 19
          </p>
          <p className="font-display mt-5 text-[clamp(18px,2.4vw,26px)] leading-[1.4]">
            5pm seating
            <span className="mx-3 inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-[#ffb9bb]" />
            7pm seating
          </p>
          <p className="font-body mx-auto mt-8 max-w-sm text-[15px] leading-relaxed">
            Ten seats each. Five courses. $85 per person, wine pairing included.
          </p>
        </section>

        <section className="mx-auto max-w-[34rem] px-6 py-20 text-center sm:py-28">
          <p data-vin-scroll="spread" className="font-body text-[16px] leading-[1.7]">
            Since our creation we have been looking forward to moments like
            this. Opening up our space to collaborative creativity is something
            we encourage and strive for, and we can&apos;t wait to bring this
            experience to life.
          </p>
        </section>

        <section className="px-6 py-16 sm:px-10 sm:py-24" style={{ backgroundColor: BERRY }}>
          <figure
            data-vin-scroll="print"
            className="mx-auto max-w-[480px] p-3 sm:p-4"
            style={{ backgroundColor: PAPER }}
          >
            <Image
              src={KITCHEN.src}
              alt={KITCHEN.alt}
              width={KITCHEN.width}
              height={KITCHEN.height}
              className="h-auto w-full"
              sizes="(max-width: 768px) 100vw, 480px"
            />
          </figure>
        </section>

        <section
          className="px-6 py-20 text-center sm:py-28"
          style={{ backgroundColor: PAPER, color: INK }}
        >
          <blockquote className="mx-auto max-w-[38rem]">
            <p
              data-vin-scroll="track"
              className="font-display mb-8 text-[clamp(22px,3vw,32px)] leading-[1.35]"
            >
              Get to know Chef Valerie.
            </p>
            <p data-vin-scroll="line" className={P_CLASS}>
              My name is Valerie Chique Rodriguez. I was born and raised in
              Carolina, Puerto Rico. A small island in the Caribbean. After
              marrying my husband we decided to move to the United States. I
              already had a bachelor&apos;s degree in sociology from the
              University of Puerto Rico but I never put it into real practice
              since it was not my passion. Sociology was one more tool that
              drove me to explore other areas. For several years I dedicated
              myself totally to the arts. Painted portraits of animals and
              landscapes in oil. Also experimented with other media such as
              epoxy resin and acrylic fluid art.
            </p>
            <p data-vin-scroll="line" className={P_CLASS}>
              During the pandemic in 2021, I decided to pursue my dream of
              being a chef. A dream I had since I was very young, I always
              considered the kitchen as one more portal to the arts. At the age
              of 26 I began my studies in culinary arts at the Culinary
              Institute of America in Hyde Park NY. This is where I learned the
              basic cooking techniques and the culture that surrounds this
              industry. I met many people and forged very valuable connections.
            </p>
            <p data-vin-scroll="line" className={P_CLASS}>
              In 2022 I graduated and that same year I moved to the Central
              Coast of California. I started working for a restaurant in
              Solvang called First and Oak. Moving on one year later I worked
              for Bar Le Cote (BLC), a Spanish-Mediterranean inspired seafood
              restaurant in which I started as a Garde Manger then moving to
              sauté and fish station. Working and being mentored by chef Brad
              from BLC helped me grow more as a leader and chef which also gave
              me the confidence to dive in other areas; helping the restaurant
              start their bread program with the addition of the saffron
              focaccia and collaborating in pop-ups outside the restaurant.
              After two years, I decided to expand my career and knowledge
              which led me to start working at Bells in Los Alamos with chef
              Daisy Ryan. As a woman and minority, is very inspiring to work
              alongside her and see all the hard work and artistry that
              involves to run a restaurant of this caliber. Working for all
              these talented chefs and collaborations lead me to start my own
              path.
            </p>
            <p data-vin-scroll="line" className={P_CLASS}>
              My mission is to create more communities in which people are not
              scared to experience culture, art and music through food. Spaces
              in which people can connect and share love and knowledge. People
              like me, looking for an outlet in which they can be themselves. I
              want to provide that outlet for everyone no matter their
              background or culture.
            </p>
            <footer data-vin-scroll="sign" className="font-display mt-8 text-[18px]">
              Valerie Chique Rodriguez
            </footer>
          </blockquote>
        </section>

        <section
          id="tickets"
          className="mx-auto max-w-[680px] scroll-mt-32 px-2 py-16 text-center min-[400px]:px-3 sm:px-6 sm:py-28"
        >
          <div
            className="w-full rounded-2xl px-0 py-3 text-left sm:rounded-3xl sm:px-6 sm:py-7"
            style={{ backgroundColor: INK }}
          >
            <TicketTailorWidget />
          </div>
          <p className={`${P_CLASS} mt-12`}>
            Live at Analogue Room, {VENUE_ADDRESS_SINGLE_LINE}.{" "}
            <TrackedDirectionsLink placement="vin_ilo_directions" className={LINK_CLASS}>
              Get directions
            </TrackedDirectionsLink>
            . Phone:{" "}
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
            See the{" "}
            <Link href="/events" className={LINK_CLASS}>
              events calendar
            </Link>{" "}
            for other upcoming nights.
          </p>
        </section>
      </main>
      <Footer />
    </>
  )
}

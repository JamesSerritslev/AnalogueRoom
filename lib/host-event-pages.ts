import { HOST_EVENT_PATH, FOOD_MENU_PATH } from "@/lib/site-routes"

/** Values stored in the inquiry form. Emails send {@link hostEventTypeLabel}. */
export const HOST_EVENT_TYPE_OPTIONS = [
  { value: "wedding-party", label: "Wedding" },
  { value: "welcome-party", label: "Welcome Party" },
  { value: "bachelorette", label: "Bachelor/Bachelorette" },
  { value: "birthday", label: "Birthday Party" },
  { value: "corporate", label: "Corporate Event" },
  { value: "listening-party", label: "Listening Party" },
  { value: "anniversary", label: "Anniversary" },
  { value: "album-release", label: "Album Release" },
  { value: "other", label: "Other" },
] as const

export type HostEventTypeValue = (typeof HOST_EVENT_TYPE_OPTIONS)[number]["value"]

export function hostEventTypeLabel(value: string): string {
  return HOST_EVENT_TYPE_OPTIONS.find((option) => option.value === value)?.label ?? value
}

export type HostEventCategorySlug =
  | "weddings"
  | "corporate"
  | "birthdays"
  | "welcome-party"
  | "bachelorette"
  | "listening-party"

export function hostEventCategoryPath(slug: HostEventCategorySlug): string {
  return `${HOST_EVENT_PATH}/${slug}`
}

export type HostEventSection = {
  eyebrow: string
  titleLead: string
  titleAccent: string
  paragraphs: string[]
}

export type HostEventFaq = {
  question: string
  answer: string
}

export type HostEventPageContent = {
  /** Null on the hub. */
  slug: HostEventCategorySlug | null
  path: string
  /** Prefills the inquiry form. Null on the hub. */
  eventType: HostEventTypeValue | null
  cardTitle: string
  cardBlurb: string
  compactHero?: boolean
  seo: {
    title: string
    description: string
    keywords: string[]
  }
  serviceName: string
  serviceType: string
  heroEyebrow: string
  heroTitleLead: string
  heroTitleAccent: string
  introEyebrow: string
  introTitleLead: string
  introTitleAccent: string
  /** Black text after the orange accent. */
  introTitleTail?: string
  /** Null on the hub so the Sanity intro stays editable. */
  intro: string | null
  sections: HostEventSection[]
  faqs: HostEventFaq[]
  inquiryTitleLead: string
  inquiryTitleAccent: string
  inquiryNote: string
}

export const HOST_EVENT_HUB: HostEventPageContent = {
  slug: null,
  path: HOST_EVENT_PATH,
  eventType: null,
  cardTitle: "All Private Events",
  cardBlurb: "A private event venue in Solvang for a full-room buyout.",
  seo: {
    title: "Private Event Venue in Solvang · Analogue Room",
    description:
      "Book a private event venue in Solvang. Analogue Room is a vinyl lounge buyout in the Santa Ynez Valley, with records, drinks, and room for up to 60.",
    keywords: [
      "private event venue Solvang",
      "venue buyout Santa Ynez Valley",
      "private party Solvang",
      "Solvang event venue",
      "wine bar buyout Solvang",
      "Analogue Room private event",
    ],
  },
  serviceName: "Private event venue in Solvang",
  serviceType: "Private event venue",
  heroEyebrow: "Private Bookings · Solvang",
  heroTitleLead: "Private Event Venue",
  heroTitleAccent: "in Solvang",
  introEyebrow: "A Room Like No Other",
  introTitleLead: "Your Night,",
  introTitleAccent: "Curated",
  intro: null,
  sections: [
    {
      eyebrow: "Santa Ynez Valley",
      titleLead: "Venue Buyout in the",
      titleAccent: "Santa Ynez Valley",
      paragraphs: [
        "Analogue Room books as a full-room venue buyout in the Santa Ynez Valley. The doors close to walk-in guests, the record shelves are yours to choose from, and the bar serves your group for the length of the booking.",
        "Downtown Solvang puts the room within a short walk of the inns and tasting rooms people are already using. Buyouts start at four hours, with seated room for about 40 and standing room for about 60.",
      ],
    },
    {
      eyebrow: "The Room",
      titleLead: "Built as a lounge,",
      titleAccent: "booked as a venue",
      paragraphs: [
        "This private event venue in Solvang is a vinyl lounge: backlit shelves, a hi-fi system, leather seating, and warm pendant light. The bar already knows how to run a night. A buyout simply keeps that night for one group.",
        "Birthdays, listening parties, corporate gatherings, and wedding-weekend events all use the same room. Send the form and tell us what you are planning.",
      ],
    },
  ],
  faqs: [
    {
      question: "Is Analogue Room a private event venue in Solvang?",
      answer:
        "Yes. The lounge at 1693 Mission Drive books privately for gatherings, with the vinyl library, bar service, and the room to your group.",
    },
    {
      question: "Can we buy out the venue in the Santa Ynez Valley?",
      answer:
        "Yes. A venue buyout closes Analogue Room to walk-in guests for your booking window. Most buyouts run four hours or longer.",
    },
    {
      question: "How many guests fit?",
      answer:
        "About 40 seated and 60 standing, in roughly 500 square feet. The layout can stay as a lounge or open up for a standing reception.",
    },
  ],
  inquiryTitleLead: "Inquire About Your",
  inquiryTitleAccent: "Event",
  inquiryNote: "Tell us about your event and we'll be in touch within 48 hours.",
}

export const HOST_EVENT_CATEGORIES: HostEventPageContent[] = [
  {
    slug: "weddings",
    path: hostEventCategoryPath("weddings"),
    eventType: "wedding-party",
    cardTitle: "Weddings",
    cardBlurb:
      "The perfect spot for newlyweds, or recently engaged couples to celebrate with great drinks and music.",
    seo: {
      title: "Weddings in Solvang · Analogue Room",
      description:
        "Weddings in Solvang at Analogue Room: a private vinyl lounge for the wedding party, the celebration, and a late-night music party for up to 60.",
      keywords: [
        "weddings Solvang",
        "wedding party Solvang",
        "wedding celebration Solvang",
        "late night wedding party Solvang",
        "wedding music party Solvang",
        "Analogue Room weddings",
      ],
    },
    serviceName: "Weddings in Solvang",
    serviceType: "Wedding party and celebration",
    heroEyebrow: "Weddings · Solvang",
    heroTitleLead: "Wedding",
    heroTitleAccent: "buyouts at Analogue Room",
    introEyebrow: "The Celebration",
    introTitleLead: "Newlyweds and",
    introTitleAccent: "the recently engaged",
    intro:
      "Analogue Room is a great spot for newlyweds or recently engaged couples to gather a group and celebrate with great drinks, music, and our signature pizza. The whole room is yours, about 40 seated or 60 standing.",
    sections: [
      {
        eyebrow: "The Room",
        titleLead: "A Hidden Gem Event Space",
        titleAccent: "in Solvang",
        paragraphs: [
          "Enjoy your night in our warmly lit bar, equipped with turntables and shelves full of your favorite tunes on vinyl.",
          "View and pick the album you want from our shelves, or bring some from your own collection.",
        ],
      },
      {
        eyebrow: "The Night",
        titleLead: "Make your celebration",
        titleAccent: "special with us",
        paragraphs: [
          "About 40 people can sit and about 60 can stand. Lounge seating stays up for a slower toast, and the room can open up when the music is the point.",
          "Four hours is the minimum. Tell us the date and the headcount, and we'll get back to you as soon as we can.",
        ],
      },
    ],
    faqs: [
      {
        question: "What music can we have?",
        answer:
          "Any music! Feel free to bring in your own personal vinyl, we will happily give them a spin.",
      },
      {
        question: "How long is the booking?",
        answer:
          "Four hours or more. The room stays closed for your group for that window. Tell us the start time you want.",
      },
      {
        question: "What other occasions can this venue be booked for?",
        answer:
          "Any type of occasion. The room also hosts birthdays, welcome parties, bachelor and bachelorette parties, corporate events, listening parties, anniversaries, album releases, and any other gathering you want the room for.",
      },
    ],
    inquiryTitleLead: "Inquire About Your",
    inquiryTitleAccent: "Wedding Party",
    inquiryNote: "Tell us about the celebration and we'll be in touch within 48 hours.",
  },
  {
    slug: "corporate",
    path: hostEventCategoryPath("corporate"),
    eventType: "corporate",
    cardTitle: "Corporate",
    cardBlurb:
      "Celebrate goals met, host a meeting, or just have a fun night out with your colleagues.",
    compactHero: true,
    seo: {
      title: "Corporate Happy Hour in Santa Barbara County · Analogue Room",
      description:
        "Corporate happy hour in Santa Barbara County. Analogue Room in Solvang is a holiday party venue and a team offsite in wine country for up to 60.",
      keywords: [
        "corporate happy hour Santa Barbara County",
        "holiday party venue Solvang",
        "team offsite wine country",
        "corporate event Solvang",
        "company party Santa Ynez Valley",
        "Analogue Room corporate",
      ],
    },
    serviceName: "Corporate events in Santa Barbara County",
    serviceType: "Corporate event venue",
    heroEyebrow: "Corporate · Santa Barbara County",
    heroTitleLead: "Corporate",
    heroTitleAccent: "buyouts at Analogue Room",
    introEyebrow: "The Team",
    introTitleLead: "Goals, a meeting,",
    introTitleAccent: "or a night out",
    intro:
      "Teams use Analogue Room to bring a warm professional energy into meetings, and celebrations. The room is private, with drinks and space for about 40 seated or 60 standing.",
    sections: [
      {
        eyebrow: "The Reason",
        titleLead: "Meetings and",
        titleAccent: "celebrations",
        paragraphs: [
          "The whole room is yours, with lounge seating, the bar, warm pendant lights, and backlit record shelves. It works for a meeting as well as an evening team celebration.",
          "About 40 people can sit, which is the better layout for a meeting. Standing room holds about 60 for a celebration. Wine, beer, and zero-proof drinks are poured for the booking.",
        ],
      },
      {
        eyebrow: "After Hours",
        titleLead: "A private room for",
        titleAccent: "your team",
        paragraphs: [
          "A booking is a private, full-room buyout in downtown Solvang. The doors close to walk-in guests, and the group can choose records to play on the hi-fi system.",
          "Four hours is the minimum. Afternoon, evening, and later starts are possible, depending on the day.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can we choose the music?",
        answer:
          "Yes. Pick records from the shelves, or bring your own vinyl and we will happily give them a spin.",
      },
      {
        question: "Is there a table big enough for meetings?",
        answer:
          "We can put together a table that fits 10.",
      },
      {
        question: "What other occasions can this venue be booked for?",
        answer:
          "Any type of occasion. The room also hosts wedding parties, birthdays, welcome parties, bachelor and bachelorette parties, listening parties, anniversaries, album releases, and any other gathering you want the room for.",
      },
    ],
    inquiryTitleLead: "Inquire About Your",
    inquiryTitleAccent: "Gathering",
    inquiryNote: "We'll be in touch within 48 hours.",
  },
  {
    slug: "birthdays",
    path: hostEventCategoryPath("birthdays"),
    eventType: "birthday",
    cardTitle: "Birthdays",
    cardBlurb:
      "Celebrate a special birthday with your favorite music, drinks, and pizza.",
    seo: {
      title: "Birthday Party Venue in Solvang · Analogue Room",
      description:
        "Birthday party venue in Solvang for a private buyout. Analogue Room is a vinyl lounge with records, drinks, and room for up to 60 guests.",
      keywords: [
        "birthday party venue Solvang",
        "birthday party Solvang",
        "private birthday Santa Ynez Valley",
        "Solvang birthday venue",
        "vinyl bar birthday",
        "Analogue Room birthday",
      ],
    },
    serviceName: "Birthday party venue in Solvang",
    serviceType: "Birthday party venue",
    heroEyebrow: "Birthdays · Solvang",
    heroTitleLead: "Birthday",
    heroTitleAccent: "buyouts at Analogue Room",
    introEyebrow: "The Birthday",
    introTitleLead: "Music, drinks,",
    introTitleAccent: "and pizza for a special birthday",
    intro:
      "Celebrate a birthday at Analogue Room with your favorite music, drinks, and pizza. The room is closed for your list, about 40 seated or 60 standing, for four hours or more.",
    sections: [
      {
        eyebrow: "The Party",
        titleLead: "Your music,",
        titleAccent: "your list",
        paragraphs: [
          "Put on the music you actually want. Pick from the shelves or hand us the records. Wine, beer, and zero-proof drinks are poured for your group.",
          `We make salads, pizza, and desserts! Check out our food menu [here](${FOOD_MENU_PATH}). We have room for about 40 seated and 60 standing. The doors will stay closed to the public during your time with us.`,
        ],
      },
      {
        eyebrow: "The Booking",
        titleLead: "Closed for",
        titleAccent: "your party",
        paragraphs: [
          "The room is closed to the public for your party. The doors stay shut to walk-in guests, and the booking belongs to your group.",
          "Four hours is the minimum. A rental can start in the afternoon, the evening, or later, depending on the day.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can we pick the music?",
        answer:
          "Of Course!!! Bring requests or pick from the shelves once you are in the room. Wine, beer, and zero-proof drinks are poured the whole time.",
      },
      {
        question: "How long is a birthday booking?",
        answer:
          "Four hours is the minimum. About 40 people can sit and about 60 can stand. Evening is the usual window.",
      },
      {
        question: "What other occasions can this venue be booked for?",
        answer:
          "Any type of occasion. The room also hosts wedding parties, welcome parties, bachelor and bachelorette parties, corporate events, listening parties, anniversaries, album releases, and any other gathering you want the room for.",
      },
    ],
    inquiryTitleLead: "Inquire About Your",
    inquiryTitleAccent: "Birthday",
    inquiryNote: "Tell us about the birthday and we'll be in touch within 48 hours.",
  },
  {
    slug: "welcome-party",
    path: hostEventCategoryPath("welcome-party"),
    eventType: "welcome-party",
    cardTitle: "Welcome Party",
    cardBlurb:
      "Host a private welcome party with your favorite music, drinks, and pizza.",
    seo: {
      title: "Welcome Party in Solvang · Analogue Room",
      description:
        "Host a welcome party in Solvang at Analogue Room. A private vinyl lounge in the Santa Ynez Valley for wedding weekends and out-of-town guests.",
      keywords: [
        "welcome party Solvang",
        "wedding welcome party Solvang",
        "welcome party Santa Ynez Valley",
        "out of town guests Solvang",
        "wedding weekend Solvang",
        "Analogue Room welcome party",
      ],
    },
    serviceName: "Welcome party in Solvang",
    serviceType: "Welcome party venue",
    heroEyebrow: "Welcome Parties · Solvang",
    heroTitleLead: "Welcome party",
    heroTitleAccent: "buyouts at Analogue Room",
    introEyebrow: "The Welcome",
    introTitleLead: "Drinks, music,",
    introTitleAccent: "and pizza",
    intro:
      "Host a welcome party at Analogue Room with your favorite music, drinks, and pizza. The room is closed to the public for your group, with space for about 40 seated or 60 standing, for four hours or more.",
    sections: [
      {
        eyebrow: "The Night",
        titleLead: "Records, drinks,",
        titleAccent: "and food",
        paragraphs: [
          "Put on the records you want to hear. Pick from the shelves or bring your own vinyl. Wine, beer, and zero-proof drinks are poured for your group.",
          `We make salads, pizza, and desserts. Check out our food menu [here](${FOOD_MENU_PATH}). The lounge seats about 40, and about 60 can stand.`,
        ],
      },
      {
        eyebrow: "The Booking",
        titleLead: "Closed to the public",
        titleAccent: "just for you!",
        paragraphs: [
          "The room is closed to the public for your welcome party. The doors stay shut to walk-in guests, and the booking belongs to your group.",
          "Four hours is the minimum. A rental can start in the afternoon, the evening, or later, depending on the day.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can we bring our own vinyl?",
        answer:
          "Of Course!!! Bring your own records or pick from the shelves. We will happily give them a spin on the hi-fi system.",
      },
      {
        question: "How many guests can we invite?",
        answer:
          "About 40 seated or 60 standing. The lounge seating and the bar are open to your group, and the doors stay closed to the public.",
      },
      {
        question: "What other occasions can this venue be booked for?",
        answer:
          "Any type of occasion. The room also hosts wedding parties, birthdays, bachelor and bachelorette parties, corporate events, listening parties, anniversaries, album releases, and any other gathering you want the room for.",
      },
    ],
    inquiryTitleLead: "Inquire About Your",
    inquiryTitleAccent: "Welcome Party",
    inquiryNote: "Tell us about the welcome party and we'll be in touch within 48 hours.",
  },
  {
    slug: "bachelorette",
    path: hostEventCategoryPath("bachelorette"),
    eventType: "bachelorette",
    cardTitle: "Bachelor/Bachelorette",
    cardBlurb:
      "Dance and enjoy drinks late into the night at Analogue Room for your bachelor or bachelorette party.",
    compactHero: true,
    seo: {
      title: "Bachelor/Bachelorette Party in the Santa Ynez Valley · Analogue Room",
      description:
        "Plan a bachelor or bachelorette party in the Santa Ynez Valley at Analogue Room in Solvang. A private vinyl lounge for the group.",
      keywords: [
        "bachelorette Santa Ynez Valley",
        "bachelor party Santa Ynez Valley",
        "bachelorette Solvang",
        "bachelor party Solvang",
        "bachelorette party wine country",
        "Analogue Room bachelorette",
      ],
    },
    serviceName: "Bachelor/Bachelorette party in the Santa Ynez Valley",
    serviceType: "Bachelor/Bachelorette party venue",
    heroEyebrow: "Bachelor/Bachelorette · Santa Ynez Valley",
    heroTitleLead: "Bachelor/Bachelorette",
    heroTitleAccent: "buyouts at Analogue Room",
    introEyebrow: "Late Night",
    introTitleLead: "Celebrate your bachelor or bachelorette party",
    introTitleAccent: "at Analogue Room",
    intro:
      "Create a night you won't forget at Analogue Room! The room is closed to the public for your group, with space for about 40 seated or 60 standing, for four hours or more.",
    sections: [
      {
        eyebrow: "The Party",
        titleLead: "Your records,",
        titleAccent: "your night",
        paragraphs: [
          "Put on the records and celebrate. Pick from the shelves or bring your own vinyl. Wine, beer, and zero-proof drinks are poured for your group.",
          `We make salads, pizza, and desserts. Check out our food menu [here](${FOOD_MENU_PATH}). About 60 can stand, and about 40 can sit.`,
        ],
      },
      {
        eyebrow: "The Booking",
        titleLead: "Closed to the public",
        titleAccent: "for the party",
        paragraphs: [
          "The room is closed to the public for your party. The doors stay shut to walk-in guests, and the booking belongs to your group.",
          "Four hours is the minimum. A rental can start in the evening and run later, depending on the day.",
        ],
      },
    ],
    faqs: [
      {
        question: "How late can the night go?",
        answer:
          "The booking can run later in the evening, depending on the day. Four hours is the minimum. Tell us the start time you want.",
      },
      {
        question: "Is the room private?",
        answer:
          "Yes. The doors close for your group. Wine, beer, and zero-proof drinks are poured the whole time, and smaller groups still get the full room.",
      },
      {
        question: "What other occasions can this venue be booked for?",
        answer:
          "Any type of occasion. The room also hosts wedding parties, birthdays, welcome parties, corporate events, listening parties, anniversaries, album releases, and any other gathering you want the room for.",
      },
    ],
    inquiryTitleLead: "Inquire About Your",
    inquiryTitleAccent: "Bachelor/Bachelorette",
    inquiryNote: "Tell us about the party and we'll be in touch within 48 hours.",
  },
  {
    slug: "listening-party",
    path: hostEventCategoryPath("listening-party"),
    eventType: "listening-party",
    cardTitle: "Listening Party",
    cardBlurb:
      "Have the whole room to your group, pick records off the shelf and listen to your favorite music with drinks & pizza.",
    seo: {
      title: "Listening Party Venue · Analogue Room in Solvang",
      description:
        "A listening party venue built for vinyl. Buy out Analogue Room in Solvang for an album playback, release night, or private session for up to 60.",
      keywords: [
        "listening party venue",
        "listening party Solvang",
        "vinyl listening party",
        "album release party Solvang",
        "private listening session",
        "Analogue Room listening party",
      ],
    },
    serviceName: "Listening party venue in Solvang",
    serviceType: "Listening party venue",
    heroEyebrow: "Listening Parties · Solvang",
    heroTitleLead: "Listening party",
    heroTitleAccent: "buyouts at Analogue Room",
    introEyebrow: "The Shelves",
    introTitleLead: "Your records,",
    introTitleAccent: "your room",
    intro:
      "Have the whole room for your group. Pick records off the shelf, listen to your favorite music, and stay for drinks and pizza. About 40 can sit and about 60 can stand.",
    sections: [
      {
        eyebrow: "The Music",
        titleLead: "Off the shelf,",
        titleAccent: "onto the system",
        paragraphs: [
          "The turntables and the shelves are yours for the booking. Pull the records you want, or bring your own collection of records. If a group is renting for an album release party, bring a copy of your new record and we will crank it up to celebrate bringing a new creation into the world. About 40 seated is the easier way to hear them.",
          "Standing room goes to about 60 if the group wants to move around. The doors stay closed for your list.",
        ],
      },
      {
        eyebrow: "The Table",
        titleLead: "Drinks",
        titleAccent: "and pizza",
        paragraphs: [
          "Wine, beer, and zero-proof drinks are poured for the night, and pizza is served with the music.",
          "Four hours is the minimum. Tell us the date, the headcount, and any records you already know you want played. We reply within 48 hours.",
        ],
      },
    ],
    faqs: [
      {
        question: "How many people fit, and for how long?",
        answer:
          "About 40 seated and 60 standing, for four hours or more. The room stays closed for your group. We're open until 10 on Thursday, Friday, and Saturday, later than most spots in Solvang. A private booking can run later into the night.",
      },
      {
        question: "Are drinks and pizza part of the night?",
        answer:
          "Yes. Wine, beer, and zero-proof drinks are poured, and pizza is served while the records play.",
      },
      {
        question: "What other occasions can this venue be booked for?",
        answer:
          "Any type of occasion. The room also hosts wedding parties, birthdays, welcome parties, bachelor and bachelorette parties, corporate events, anniversaries, album releases, and any other gathering you want the room for.",
      },
    ],
    inquiryTitleLead: "Inquire About Your",
    inquiryTitleAccent: "Listening Party",
    inquiryNote: "Tell us about the listening party and we'll be in touch within 48 hours.",
  },
]

export function getHostEventCategory(slug: string): HostEventPageContent | undefined {
  const decoded = decodeURIComponent(slug)
  return HOST_EVENT_CATEGORIES.find((page) => page.slug === decoded)
}

export function hostEventCategoryPaths(): string[] {
  return HOST_EVENT_CATEGORIES.map((page) => page.path)
}

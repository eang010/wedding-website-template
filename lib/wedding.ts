import {
  addDays,
  addMonths,
  format,
  setHours,
  setMinutes,
  setSeconds,
  setMilliseconds,
  subMinutes,
  subWeeks,
} from "date-fns"

/**
 * Wedding site content — edit this file to reuse the template for a real couple.
 *
 * 1. Update names, venue, story, hashtag, gallery, and FAQ below.
 * 2. Replace files in public/images and public/audio/bgm.mp3.
 * 3. Swap rolling dates for real ones, e.g.
 *    ceremony.start = new Date("2027-06-12T12:30:00")
 * 4. Set NEXT_PUBLIC_GOOGLE_SCRIPT_URL for live RSVP (omit it to keep demo mode).
 */

export type GalleryImage = {
  src: string
  alt: string
  caption: string
}

export type FaqItem = {
  question: string
  answer: string
  keywords: string[]
}

export type WeddingEvent = {
  start: Date
  end: Date
}

function atLocalTime(date: Date, hours: number, minutes: number) {
  return setMilliseconds(setSeconds(setMinutes(setHours(date, hours), minutes), 0), 0)
}

/** Saturday on or after `monthsAhead` months from today. */
function saturdayMonthsFromNow(monthsAhead: number) {
  const base = addMonths(new Date(), monthsAhead)
  const daysUntilSaturday = (6 - base.getDay() + 7) % 7
  return addDays(base, daysUntilSaturday)
}

export function formatLongDate(date: Date) {
  return format(date, "EEEE, MMMM d, yyyy")
}

export function formatShortDate(date: Date) {
  return format(date, "d MMMM yyyy")
}

export function formatTime(date: Date) {
  return format(date, "h:mm a")
}

export function formatTimeRange(start: Date, end: Date) {
  return `${formatTime(start)} – ${formatTime(end)}`
}

const partner1 = "Ava"
const partner2 = "Noah"
const displayName = `${partner1} & ${partner2}`
const hashtag = "#AvaAndNoah"

const venue = {
  name: "Willowbrook Hotel",
  address: "12 Garden Road, Singapore 238800",
  mapsQuery: "Willowbrook Hotel, 12 Garden Road, Singapore",
}

const ceremonyDay = saturdayMonthsFromNow(6)
const ceremony: WeddingEvent = {
  start: atLocalTime(ceremonyDay, 12, 30),
  end: atLocalTime(ceremonyDay, 15, 30),
}
const solemnization: WeddingEvent = {
  start: atLocalTime(ceremonyDay, 11, 30),
  end: atLocalTime(ceremonyDay, 12, 0),
}
const rsvpDeadline = subWeeks(ceremony.start, 8)
const ceremonyArrival = subMinutes(ceremony.start, 15)
const solemnizationArrival = subMinutes(solemnization.start, 15)

const faq: FaqItem[] = [
  {
    question: "When is the RSVP deadline?",
    answer: `The RSVP deadline is ${formatShortDate(rsvpDeadline)}. Please RSVP by then to ensure we have enough food and drinks for everyone.`,
    keywords: ["RSVP", "deadline"],
  },
  {
    question: "Is it okay to take pictures with our phones and cameras during the wedding?",
    answer:
      "Yes! We would love for you to take photos and share them with us! Please feel free to capture moments throughout the ceremony and reception. We just ask that you be mindful of the professional photographers and avoid blocking their shots during key moments.",
    keywords: ["photos", "pictures", "cameras", "phones", "photography", "social media", "sharing"],
  },
  {
    question: "What should I wear to the wedding?",
    answer:
      "We recommend semi-formal to formal attire. For men, a suit or dress shirt with slacks is perfect. For women, a dress or elegant outfit would be lovely.",
    keywords: ["dress code", "attire", "clothing", "outfit", "formal", "suit", "dress", "white", "colors"],
  },
  {
    question: "Will there be parking available at the venue?",
    answer: `Yes, ${venue.name} has a parking lot with ample space for guests. We recommend arriving 15–20 minutes early to find parking and get seated comfortably.`,
    keywords: ["parking", "cars", "driving", "venue", "arrival", "transportation"],
  },
  {
    question: "What time should I arrive?",
    answer: `Please plan to arrive by ${formatTime(ceremonyArrival)} for the ${formatTime(ceremony.start)} ceremony. This will give you time to find parking, sign the guest book, and find your seat. If you're attending the solemnization at ${formatTime(solemnization.start)}, please arrive by ${formatTime(solemnizationArrival)}.`,
    keywords: ["time", "arrival", "schedule", "when", "ceremony", "solemnization", "punctual"],
  },
  {
    question: "Can I bring my children?",
    answer:
      "We love children! Families with children are welcome at the ceremony. We'll have some kid-friendly meal options available. Please include children in your guest count when you RSVP.",
    keywords: ["children", "kids", "family", "babies", "minors", "child-friendly"],
  },
  {
    question: "Is there a hashtag for social media?",
    answer: `Yes! Please use ${hashtag} when posting photos on social media. We'd love to see all your pictures and memories from our special day!`,
    keywords: ["hashtag", "social media", "instagram", "facebook", "twitter", "sharing", "photos"],
  },
]

export const wedding = {
  partner1,
  partner2,
  lastNames: {
    partner1: "Chen",
    partner2: "Tan",
  },
  displayName,
  shortName: `${partner1[0]}&${partner2[0]} Wedding`,
  hashtag,
  heroImage: "/images/hero.jpg",
  audioSrc: "/audio/bgm.mp3",
  story:
    "What began as a chance encounter blossomed into a love beyond anything we could have imagined. As we turn the page to this exciting new chapter, we can't wait to celebrate our special day with our friends and family.",
  venue,
  ceremony,
  solemnization: solemnization as WeddingEvent | undefined,
  rsvpDeadline,
  gallery: [
    {
      src: "/images/gallery-1.jpg",
      alt: "Walking together",
      caption: "Quite a view, but you are my only view",
    },
    {
      src: "/images/gallery-2.jpg",
      alt: "A quiet moment",
      caption: "My home is where you are",
    },
    {
      src: "/images/gallery-3.jpg",
      alt: "Engagement photo",
      caption: "The day we got engaged",
    },
    {
      src: "/images/gallery-4.jpg",
      alt: "Adventure together",
      caption: "The adventure awaits",
    },
    {
      src: "/images/gallery-5.jpg",
      alt: "A sunny afternoon",
      caption: "Ah, the future is bright",
    },
    {
      src: "/images/gallery-6.jpg",
      alt: "Together forever",
      caption: "You and I, together forever",
    },
  ] satisfies GalleryImage[],
  faq,
}

import { DEFAULT_HOURS } from "@/lib/content-defaults"
import type { HoursRow } from "@/lib/sanity/types"
import { VENUE_OPENING_HOURS } from "@/lib/venue-location"

const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const

export type PacificDate = {
  year: number
  month: number
  day: number
}

export type HolidayHoursRow = {
  label: string
  value: string
  closed: boolean
}

export type NewYearsEveHours = {
  year: number
  dateIso: string
  weekday: string
  opens: string
  opensDisplay: string
  regularCloses: string
  regularClosesDisplay: string
  display: string
}

export type NewYearsDayHours = {
  year: number
  dateIso: string
  weekday: string
  display: string
  closed: true
}

/** Calendar date in America/Los_Angeles. */
export function pacificDate(now = new Date()): PacificDate {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now)
  const value = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value)
  return { year: value("year"), month: value("month"), day: value("day") }
}

export function dateKey(year: number, month: number, day: number): number {
  return year * 10000 + month * 100 + day
}

export function shiftKey(key: number, days: number): number {
  const year = Math.floor(key / 10000)
  const month = Math.floor((key % 10000) / 100)
  const day = key % 100
  const date = new Date(Date.UTC(year, month - 1, day))
  date.setUTCDate(date.getUTCDate() + days)
  return dateKey(
    date.getUTCFullYear(),
    date.getUTCMonth() + 1,
    date.getUTCDate(),
  )
}

/** Fourth Thursday in November. */
export function thanksgivingKey(year: number): number {
  const first = new Date(Date.UTC(year, 10, 1))
  const weekday = first.getUTCDay()
  const firstThursday = 1 + ((4 - weekday + 7) % 7)
  return dateKey(year, 11, firstThursday + 21)
}

function weekdayIndex(year: number, month: number, day: number): number {
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay()
}

function weekdayName(year: number, month: number, day: number): string {
  return WEEKDAY_NAMES[weekdayIndex(year, month, day)]
}

function formatClock(hhmm: string): string {
  const [hourRaw, minuteRaw] = hhmm.split(":")
  const hour = Number(hourRaw)
  const minute = Number(minuteRaw)
  const meridiem = hour >= 12 ? "pm" : "am"
  const hour12 = hour % 12 === 0 ? 12 : hour % 12
  if (minute === 0) return `${hour12}${meridiem}`
  return `${hour12}:${String(minute).padStart(2, "0")}${meridiem}`
}

function regularHoursForWeekday(weekday: string): {
  opens: string
  closes: string
  row: HoursRow
} {
  const schema = VENUE_OPENING_HOURS.find((item) => item.dayOfWeek === weekday)
  const row =
    DEFAULT_HOURS.find((item) => item.day === weekday) ?? DEFAULT_HOURS[0]
  return {
    opens: schema?.opens ?? "16:00",
    closes: schema?.closes ?? "22:00",
    row,
  }
}

/**
 * New Year's Eve hours for a given year.
 * December 31 follows that weekday's opening time, then stays open late.
 */
export function getNewYearsEveHours(year: number): NewYearsEveHours {
  const weekday = weekdayName(year, 12, 31)
  const regular = regularHoursForWeekday(weekday)
  const opensDisplay = formatClock(regular.opens)
  const regularClosesDisplay = formatClock(regular.closes)
  return {
    year,
    dateIso: `${year}-12-31`,
    weekday,
    opens: regular.opens,
    opensDisplay,
    regularCloses: regular.closes,
    regularClosesDisplay,
    display: `Open late from ${opensDisplay}`,
  }
}

/** New Year's Day is closed. */
export function getNewYearsDayHours(year: number): NewYearsDayHours {
  const nextYear = year + 1
  return {
    year: nextYear,
    dateIso: `${nextYear}-01-01`,
    weekday: weekdayName(nextYear, 1, 1),
    display: "Closed",
    closed: true,
  }
}

export function isNewYearsEve(now = new Date()): boolean {
  const { month, day } = pacificDate(now)
  return month === 12 && day === 31
}

export function isNewYearsDay(now = new Date()): boolean {
  const { month, day } = pacificDate(now)
  return month === 1 && day === 1
}

/** Show New Year's hours from December 21 through January 1. */
export function isNewYearsHoursWindow(now = new Date()): boolean {
  const { year, month, day } = pacificDate(now)
  const today = dateKey(year, month, day)
  if (month === 1 && day === 1) return true
  const start = dateKey(year, 12, 21)
  const eve = dateKey(year, 12, 31)
  return today >= start && today <= eve
}

function newYearsEveYear(now = new Date()): number {
  const { year, month, day } = pacificDate(now)
  if (month === 1 && day === 1) return year - 1
  return year
}

export function getNewYearsHolidayRows(now = new Date()): HolidayHoursRow[] {
  const eveYear = newYearsEveYear(now)
  const eve = getNewYearsEveHours(eveYear)
  const day = getNewYearsDayHours(eveYear)
  return [
    {
      label: `New Year's Eve · ${eve.weekday}, December 31, ${eve.year}`,
      value: eve.display,
      closed: false,
    },
    {
      label: `New Year's Day · ${day.weekday}, January 1, ${day.year}`,
      value: day.display,
      closed: true,
    },
  ]
}

export function newYearsEveSummary(now = new Date()): string {
  const eveYear = newYearsEveYear(now)
  const eve = getNewYearsEveHours(eveYear)
  return `New Year's Eve ${eve.year}: ${eve.display}. New Year's Day: closed.`
}

/** schema.org special hours for New Year's Eve and New Year's Day. */
export function getNewYearsSpecialOpeningHours(now = new Date()) {
  if (!isNewYearsHoursWindow(now)) return []
  const eveYear = newYearsEveYear(now)
  const eve = getNewYearsEveHours(eveYear)
  const day = getNewYearsDayHours(eveYear)
  return [
    {
      "@type": "OpeningHoursSpecification" as const,
      validFrom: eve.dateIso,
      validThrough: eve.dateIso,
      opens: eve.opens,
      closes: eve.regularCloses,
    },
    {
      "@type": "OpeningHoursSpecification" as const,
      validFrom: day.dateIso,
      validThrough: day.dateIso,
      opens: "00:00",
      closes: "00:00",
    },
  ]
}

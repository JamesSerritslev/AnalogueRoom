"use client"

import { useEffect, useState } from "react"

type HolidayNotice = {
  id: string
  message: string
  /** Space the Order Online button needs so it sits above this bar. */
  barSpace: string
}

const LEAD_DAYS = 3

function pacificDate(now: Date): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now)
  const value = (type: string) => Number(parts.find((part) => part.type === type)?.value)
  return { year: value("year"), month: value("month"), day: value("day") }
}

function dateKey(year: number, month: number, day: number): number {
  return year * 10000 + month * 100 + day
}

/** Fourth Thursday in November. */
function thanksgivingKey(year: number): number {
  const first = new Date(Date.UTC(year, 10, 1))
  const weekday = first.getUTCDay()
  const firstThursday = 1 + ((4 - weekday + 7) % 7)
  return dateKey(year, 11, firstThursday + 21)
}

function shiftKey(key: number, days: number): number {
  const year = Math.floor(key / 10000)
  const month = Math.floor((key % 10000) / 100)
  const day = key % 100
  const date = new Date(Date.UTC(year, month - 1, day))
  date.setUTCDate(date.getUTCDate() + days)
  return dateKey(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate())
}

export function holidayNoticeFor(now = new Date()): HolidayNotice | null {
  const { year, month, day } = pacificDate(now)
  const today = dateKey(year, month, day)
  const thanksgiving = thanksgivingKey(year)

  if (today >= shiftKey(thanksgiving, -LEAD_DAYS) && today <= thanksgiving) {
    return {
      id: `thanksgiving-${year}`,
      message: "We're closed Thanksgiving Day.",
      barSpace: "6.5rem",
    }
  }

  const winterStart = dateKey(year, 12, 24 - LEAD_DAYS)
  const newYearsDay = dateKey(year + 1, 1, 1)
  if (today >= winterStart && today <= newYearsDay) {
    return {
      id: `winter-holidays-${year}`,
      message:
        "We're closed Christmas Eve, Christmas Day, New Year's Eve, and New Year's Day.",
      barSpace: "9.5rem",
    }
  }

  return null
}

function storageKey(id: string): string {
  return `ar-holiday-notice-${id}`
}

export function HolidayClosurePopup() {
  const [notice] = useState<HolidayNotice | null>(() => holidayNoticeFor())
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (!notice) return
    try {
      if (window.localStorage.getItem(storageKey(notice.id)) === "dismissed") {
        setDismissed(true)
      }
    } catch {
      // Storage can be blocked. Keep the notice visible.
    }
  }, [notice])

  if (!notice || dismissed) return null

  const dismiss = () => {
    try {
      window.localStorage.setItem(storageKey(notice.id), "dismissed")
    } catch {
      // Ignore storage failures and still close it.
    }
    setDismissed(true)
  }

  return (
    <div
      role="status"
      className="fixed inset-x-0 bottom-0 z-[108] border-t-2 border-orange bg-coal px-4 py-4 text-cream shadow-[0_-12px_40px_rgba(0,0,0,0.35)] sm:px-6 sm:py-5"
      style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      <style>{`:root{--holiday-bar-h:${notice.barSpace}}`}</style>
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <p className="max-w-[720px] font-display text-[clamp(22px,3vw,32px)] leading-[1.1]">
            {notice.message}
          </p>
        </div>
        <button
          type="button"
          onClick={dismiss}
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-cream/80 transition-colors hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          aria-label="Dismiss holiday hours"
        >
          <span aria-hidden className="font-display text-2xl leading-none">
            ×
          </span>
        </button>
      </div>
    </div>
  )
}

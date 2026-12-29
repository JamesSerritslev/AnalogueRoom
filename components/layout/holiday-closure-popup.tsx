"use client"

import { useEffect, useState } from "react"
import {
  dateKey,
  pacificDate,
  shiftKey,
  thanksgivingKey,
} from "@/lib/venue-hours"

type HolidayNotice = {
  id: string
  message: string
  /** Space the Order Online button needs so it sits above this bar. */
  barSpace: string
}

const LEAD_DAYS = 3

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

  const christmasDay = dateKey(year, 12, 25)
  const winterStart = dateKey(year, 12, 24 - LEAD_DAYS)
  if (today >= winterStart && today <= christmasDay) {
    return {
      id: `christmas-${year}`,
      message: "Closed Christmas Day.",
      barSpace: "6.5rem",
    }
  }

  const dayAfterChristmas = dateKey(year, 12, 26)
  const newYearsEve = dateKey(year, 12, 31)
  const newYearsDay = dateKey(year + 1, 1, 1)
  if (today >= dayAfterChristmas && today <= newYearsEve) {
    return {
      id: `new-years-eve-${year}`,
      message: "Open late on New Year's Eve.\nClosed New Year's Day.",
      barSpace: "6.5rem",
    }
  }
  if (today === newYearsDay) {
    return {
      id: `new-years-day-${year + 1}`,
      message: "Closed New Year's Day.",
      barSpace: "6.5rem",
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
          <p className="max-w-[720px] whitespace-pre-line pr-14 font-display text-[clamp(20px,3vw,32px)] leading-[1.15] sm:pr-0">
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

import Link from "next/link"
import {
  getNewYearsHolidayRows,
  isNewYearsHoursWindow,
} from "@/lib/venue-hours"
import { NEW_YEARS_SOLVANG_PATH } from "@/lib/site-routes"

type HolidayHoursNoteProps = {
  className?: string
}

/** Date-aware New Year's hours. Shown from December 21 through January 1. */
export function HolidayHoursNote({ className = "" }: HolidayHoursNoteProps) {
  if (!isNewYearsHoursWindow()) return null

  const rows = getNewYearsHolidayRows()

  return (
    <aside
      className={`border border-coal/12 bg-parched/50 px-4 py-4 sm:px-5 ${className}`.trim()}
    >
      <p className="font-label mb-3 text-[10px] tracking-[0.28em] text-orange uppercase">
        Holiday hours
      </p>
      <ul className="space-y-2">
        {rows.map((row) => (
          <li
            key={row.label}
            className="flex items-baseline justify-between gap-4"
          >
            <span className="font-body text-[14px] text-coal/80">{row.label}</span>
            <span
              className={`shrink-0 font-body text-[14px] ${
                row.closed ? "italic text-coal/55" : "text-coal"
              }`}
            >
              {row.value}
            </span>
          </li>
        ))}
      </ul>
      <p className="font-body mt-3 text-[13px] leading-relaxed text-coal/70">
        Details are on the{" "}
        <Link
          href={NEW_YEARS_SOLVANG_PATH}
          className="text-orange underline decoration-orange/40 underline-offset-4 transition-colors hover:decoration-orange"
        >
          New Year&apos;s in Solvang
        </Link>{" "}
        page.
      </p>
    </aside>
  )
}

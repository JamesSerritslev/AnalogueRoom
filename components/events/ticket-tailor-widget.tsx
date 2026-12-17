"use client"

import { useEffect, useRef } from "react"

const WIDGET_SRC = "https://cdn.tickettailor.com/js/widgets/min/widget.js"
const TICKET_URL =
  "https://www.tickettailor.com/all-tickets/analogueroom/?ref=website_widget&show_venue=false"

/**
 * Ticket Tailor's embed. Next.js would hoist a raw script out of `.tt-widget`,
 * and the widget only starts when that parent class is exactly `tt-widget`.
 * Edge's mobile preview also ignores a percentage width on the frame, so the
 * checkout lays out in a narrow column. The frame width is set in pixels.
 */
export function TicketTailorWidget() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const mobile = window.matchMedia("(max-width: 639px)")
    if (mobile.matches) return

    if (!root.querySelector("script")) {
      const script = document.createElement("script")
      script.src = WIDGET_SRC
      script.async = true
      script.setAttribute("data-url", TICKET_URL)
      script.setAttribute("data-type", "inline")
      script.setAttribute("data-inline-minimal", "true")
      script.setAttribute("data-inline-show-logo", "false")
      script.setAttribute("data-inline-bg-fill", "false")
      script.setAttribute("data-inline-inherit-ref-from-url-param", "")
      script.setAttribute("data-inline-ref", "website_widget")
      root.appendChild(script)
    }

    let applied = 0

    const fit = () => {
      const iframe = root.querySelector("iframe")
      if (!(iframe instanceof HTMLIFrameElement)) return false
      const width = Math.floor(root.getBoundingClientRect().width)
      if (width < 8) return false

      iframe.style.setProperty("display", "block", "important")
      iframe.style.setProperty("width", `${width}px`, "important")
      iframe.style.setProperty("max-width", "100%", "important")
      iframe.style.setProperty("min-width", "0px", "important")

      // Edge's mobile preview sizes the framed page from the width attribute
      // at load time. A percentage width leaves that page as a narrow column.
      if (applied !== width) {
        applied = width
        iframe.setAttribute("width", String(width))
        const src = iframe.src
        if (src && iframe.getAttribute("data-layout-width") !== String(width)) {
          iframe.setAttribute("data-layout-width", String(width))
          iframe.src = src
        }
      }

      const resizer = (
        iframe as HTMLIFrameElement & { iFrameResizer?: { resize?: () => void } }
      ).iFrameResizer
      resizer?.resize?.()
      return true
    }

    const observer = new ResizeObserver(() => {
      fit()
    })
    observer.observe(root)
    const mutations = new MutationObserver(() => {
      fit()
    })
    mutations.observe(root, { childList: true, subtree: true })
    const timer = window.setInterval(() => {
      if (fit()) window.clearInterval(timer)
    }, 150)
    window.addEventListener("resize", fit)

    return () => {
      window.clearInterval(timer)
      observer.disconnect()
      mutations.disconnect()
      window.removeEventListener("resize", fit)
    }
  }, [])

  return (
    <>
      <div className="px-5 py-8 text-center text-[#ffb9bb] sm:hidden">
        <p className="font-display text-[28px] leading-tight">VIN-ILO x Analogue Room</p>
        <p className="mt-3 font-body text-[15px] leading-relaxed">
          Tue Jan 19, 2027
          <br />
          5:00 PM – 9:00 PM
        </p>
        <ul className="mt-6 border-t border-[#ffb9bb]/30 text-left">
          <li className="flex items-baseline justify-between gap-4 border-b border-[#ffb9bb]/30 py-4">
            <span className="font-body text-[16px]">5:00 PM Seating</span>
            <span className="font-body text-[16px]">$85</span>
          </li>
          <li className="flex items-baseline justify-between gap-4 border-b border-[#ffb9bb]/30 py-4">
            <span className="font-body text-[16px]">7:00 PM Seating</span>
            <span className="font-body text-[16px]">$85</span>
          </li>
        </ul>
        <a
          href={TICKET_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#ffb9bb] px-8 font-label text-[11px] tracking-[0.28em] text-[#1c3410] uppercase"
        >
          Buy tickets
        </a>
        <p className="mt-4 font-body text-[13px] leading-relaxed text-[#ffb9bb]/80">
          Ten seats each. A booking fee is added at checkout.
        </p>
      </div>
      <div className="hidden sm:block">
        <div ref={rootRef} className="tt-widget">
          <div className="tt-widget-fallback">
            <p>
              <a href={TICKET_URL} target="_blank" rel="noopener noreferrer">
                Click here to buy tickets
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

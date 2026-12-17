"use client"

import { useLayoutEffect } from "react"

/**
 * Arms the Vin-Ilo scroll scenes. Content stays visible until this runs,
 * and stays visible when the visitor prefers reduced motion.
 * Buy tickets glides to the checkout. The ticket panel stays still.
 */
export function VinIloMotion() {
  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href="#tickets"]')
      if (!link) return
      const target = document.getElementById("tickets")
      if (!target) return
      event.preventDefault()

      const html = document.documentElement
      const start = window.scrollY
      const top = Math.max(0, target.getBoundingClientRect().top + start - 12)

      if (reduce || Math.abs(top - start) < 8) {
        const previous = html.style.scrollBehavior
        html.style.scrollBehavior = "auto"
        window.scrollTo(0, top)
        html.style.scrollBehavior = previous
        history.replaceState(null, "", "#tickets")
        return
      }

      const previous = html.style.scrollBehavior
      html.style.scrollBehavior = "auto"
      const distance = top - start
      const duration = Math.min(1400, Math.max(780, Math.abs(distance) * 0.45))
      const t0 = performance.now()

      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / duration)
        const eased = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
        window.scrollTo(0, start + distance * eased)
        if (t < 1) {
          requestAnimationFrame(tick)
          return
        }
        html.style.scrollBehavior = previous
        history.replaceState(null, "", "#tickets")
      }

      requestAnimationFrame(tick)
    }

    document.addEventListener("click", onClick)

    if (reduce) {
      return () => document.removeEventListener("click", onClick)
    }

    const nodes = document.querySelectorAll<HTMLElement>("[data-vin-scroll]")
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const tall = entry.boundingClientRect.height > window.innerHeight * 0.7
          const ready = tall ? entry.isIntersecting : entry.intersectionRatio >= 0.15
          if (!ready) continue
          entry.target.classList.add("is-in")
          observer.unobserve(entry.target)
        }
      },
      { threshold: [0, 0.15], rootMargin: "0px 0px -8% 0px" },
    )

    nodes.forEach((node) => {
      node.classList.add("vin-ilo-arm")
      observer.observe(node)
    })

    return () => {
      document.removeEventListener("click", onClick)
      observer.disconnect()
    }
  }, [])

  return null
}

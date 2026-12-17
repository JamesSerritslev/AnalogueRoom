"use client"

import { useRef, type ReactNode } from "react"
import { usePathname } from "next/navigation"

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const isStudio = pathname === "/studio" || pathname.startsWith("/studio/")
  const prevPath = useRef(pathname)
  const navigated = useRef(false)
  if (prevPath.current !== pathname) {
    prevPath.current = pathname
    navigated.current = true
  }

  return (
    <div
      key={isStudio ? "studio" : pathname}
      className={`relative z-[1] min-h-dvh min-w-0 w-full max-w-full ${
        !isStudio && navigated.current ? "page-transition" : ""
      }`}
    >
      {children}
    </div>
  )
}

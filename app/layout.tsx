import type { Metadata, Viewport } from "next"
import "./globals.css"
import { draftMode } from "next/headers"
import { DraftModeLoader } from "@/components/studio/draft-mode-loader"
import { LocalBusinessJsonLd } from "@/components/shared/local-business-json-ld"
import { GoogleAnalytics } from "@/components/layout/google-analytics"
import { PageTransition } from "@/components/layout/page-transition"
import { NavGate } from "@/components/layout/nav-gate"
import { HolidayClosurePopup } from "@/components/layout/holiday-closure-popup"
import { OrderOnlineFab } from "@/components/layout/order-online-fab"
import { SiteNavigation } from "@/components/layout/site-navigation"
import { fontVariables } from "@/lib/fonts"
import { VIN_ILO_PATH } from "@/lib/site-routes"
import { getSiteUrl } from "@/lib/site-url"
import { SanityLive } from "@/sanity/lib/live"

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#282b2e",
}

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Analogue Room · Vinyl Bar & Lounge in Solvang, CA",
    template: "%s · Analogue Room",
  },
  icons: {
    // Google prefers a stable square PNG larger than 48px; Bing wants /favicon.ico.
    icon: [
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  verification: {
    other: {
      "msvalidate.01": "2CF82E3E82C611FCBE60DCC61409B712",
    },
  },
  other: {
    "msapplication-TileImage": "/icon-192.png",
    "msapplication-TileColor": "#282b2e",
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const { isEnabled } = await draftMode()

  return (
    <html lang="en" data-scroll-behavior="smooth" className={fontVariables} suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="font-body min-h-dvh min-w-0 overflow-x-clip bg-cream text-coal antialiased"
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var path=location.pathname;if(path!==${JSON.stringify(VIN_ILO_PATH)}&&path!==${JSON.stringify(VIN_ILO_PATH)}+"/")return;var html=document.documentElement;var nav=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0];var type=nav&&nav.type;if(type==="back_forward")return;history.scrollRestoration="manual";html.style.scrollBehavior="auto";var ref="";try{ref=document.referrer?new URL(document.referrer).origin:""}catch(e){}if(type==="reload")html.classList.add("vin-ilo-reload");else if(type==="navigate"&&ref!==location.origin)html.classList.add("vin-ilo-from-outside");scrollTo(0,0);addEventListener("pageshow",function(e){if(e.persisted)return;requestAnimationFrame(function(){requestAnimationFrame(function(){scrollTo(0,0);html.style.scrollBehavior=""})})});}catch(e){}})();`,
          }}
        />
        <LocalBusinessJsonLd />
        <NavGate>
          <SiteNavigation />
          <OrderOnlineFab />
          <HolidayClosurePopup />
        </NavGate>
        <PageTransition>{children}</PageTransition>
        <GoogleAnalytics />
        {isEnabled ? (
          <>
            <SanityLive />
            <DraftModeLoader />
          </>
        ) : null}
      </body>
    </html>
  )
}

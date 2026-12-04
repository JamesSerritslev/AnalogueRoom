import type { Metadata } from "next"
import { HostEventLanding } from "@/components/host-event/host-event-landing"
import { HOST_EVENT_HUB } from "@/lib/host-event-pages"
import { buildPageMetadata } from "@/lib/page-metadata"

export const metadata: Metadata = buildPageMetadata({
  ...HOST_EVENT_HUB.seo,
  path: HOST_EVENT_HUB.path,
})

export const revalidate = 60

export default function HostEventPage() {
  return <HostEventLanding page={HOST_EVENT_HUB} />
}

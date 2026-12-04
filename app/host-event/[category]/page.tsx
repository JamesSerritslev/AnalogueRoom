import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { HostEventLanding } from "@/components/host-event/host-event-landing"
import { getHostEventCategory, HOST_EVENT_CATEGORIES } from "@/lib/host-event-pages"
import { buildPageMetadata } from "@/lib/page-metadata"

export const revalidate = 60
export const dynamicParams = false

type PageProps = { params: Promise<{ category: string }> }

export function generateStaticParams() {
  return HOST_EVENT_CATEGORIES.flatMap((page) =>
    page.slug ? [{ category: page.slug }] : [],
  )
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params
  const page = getHostEventCategory(category)
  if (!page) notFound()
  return buildPageMetadata({
    ...page.seo,
    path: page.path,
  })
}

export default async function HostEventCategoryPage({ params }: PageProps) {
  const { category } = await params
  const page = getHostEventCategory(category)
  if (!page) notFound()
  return <HostEventLanding page={page} />
}

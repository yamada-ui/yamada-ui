import type { Metadata } from "next"
import { Box } from "@yamada-ui/react"
import { notFound } from "next/navigation"
import { docs } from "#velite"
import { MDXContent } from "@/components/mdx"
import { getDocs } from "@/data"
import { getPathname } from "@/i18n"
import { generateOg } from "@/utils/next"
import { mdToText } from "@/utils/string"
import { Header } from "./header"
import { Toc } from "./toc"

function getDoc(locale: string, slug: string[]) {
  return docs.find(
    (doc) => doc.locale === locale && doc.slug.join("/") === slug.join("/"),
  )
}

export function generateStaticParams({
  params,
}: {
  params: { locale: string }
}) {
  const shards = Number(process.env.WWW_BUILD_SHARDS) || 1
  const shard = Number(process.env.WWW_BUILD_SHARD) || 0

  return getDocs(params.locale)
    .filter((_, index) => index % shards === shard)
    .map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/docs/[...slug]">): Promise<Metadata> {
  const { locale, slug } = await params
  const doc = getDoc(locale, slug)

  if (!doc) return {}

  const { description, pathname, title } = doc
  const canonical = getPathname({ href: pathname, locale: doc.locale })
  const transformedDescription = mdToText(description)

  return {
    alternates: { canonical },
    description: transformedDescription,
    title,
    ...generateOg(title, transformedDescription),
  }
}

export default async function Page({
  params,
}: PageProps<"/[locale]/docs/[...slug]">) {
  const { locale, slug } = await params
  const doc = getDoc(locale, slug)

  if (!doc) return notFound()

  return (
    <>
      <Box minW="0" w="full">
        <Header {...doc} />

        <MDXContent code={doc.code} />
      </Box>

      <Toc {...doc} />
    </>
  )
}

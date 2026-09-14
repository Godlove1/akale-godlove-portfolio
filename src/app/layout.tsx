import type { Metadata, Viewport } from "next"
import "@/app/globals.css"
import { Bricolage_Grotesque, Inter } from "next/font/google"
import { cn } from "@/lib/utils"
import { getJsonLdGraph } from "@/lib/json-ld"
import {
  SITE_URL,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  PERSON,
  SEO,
  OG,
} from "@/lib/config"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1220",
  colorScheme: "dark",
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | ${SITE_TAGLINE} in Buea, Cameroon`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: SEO.keywords,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      en: SITE_URL,
      "x-default": SITE_URL,
    },
    types: {
      "text/plain": [
        { url: `${SITE_URL}/llms.txt`, title: "LLM profile" },
        { url: `${SITE_URL}/llms-full.txt`, title: "Full LLM profile" },
      ],
    },
  },
  openGraph: {
    type: "profile",
    locale: OG.locale,
    url: SITE_URL,
    siteName: SITE_NAME,
    title: OG.title,
    description: OG.description,
    firstName: PERSON.firstName,
    lastName: PERSON.lastName,
    username: "akalegodlove",
    images: [
      {
        url: OG.image,
        width: 1200,
        height: 630,
        alt: OG.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG.title,
    description: OG.description,
    site: SEO.twitterHandle,
    creator: SEO.twitterHandle,
    images: [OG.image],
  },
  category: "technology",
  other: {
    "geo.region": "CM-SW",
    "geo.placename": "Buea, Cameroon",
    "geo.position": "4.1527;9.2416",
    ICBM: "4.1527, 9.2416",
    "content-language": "en",
  },
}

const jsonLd = getJsonLdGraph()

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(inter.variable, bricolage.variable)}
    >
      <head>
        <link rel="author" href={`${SITE_URL}/humans.txt`} />
        <link rel="describedby" href={`${SITE_URL}/llms.txt`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={cn("min-h-screen bg-[#0B1220] font-sans text-[#F8FAFC] antialiased")}>
        {children}
      </body>
    </html>
  )
}

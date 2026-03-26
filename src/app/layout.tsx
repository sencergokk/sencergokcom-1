import type { Metadata } from "next"
import { JetBrains_Mono } from "next/font/google"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { ThemeProvider } from "@/components/theme-provider"
import { siteConfig, siteUrl } from "@/lib/site-config"

function siteVerification(): Metadata["verification"] | undefined {
  const verification: NonNullable<Metadata["verification"]> = {}
  if (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION) {
    verification.google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
  }
  if (process.env.NEXT_PUBLIC_YANDEX_VERIFICATION) {
    verification.yandex = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION
  }
  return Object.keys(verification).length > 0 ? verification : undefined
}

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

const ogImage = `${siteUrl}/opengraph-image`
const verificationMeta = siteVerification()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} — Web & mobil uygulama geliştirici`,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.defaultDescription,
  applicationName: `${siteConfig.name} Portfolio`,
  authors: [{ name: siteConfig.name, url: siteUrl }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteUrl,
    siteName: `${siteConfig.name} Portfolio`,
    title: `${siteConfig.name} — Web & mobil uygulama geliştirici`,
    description: siteConfig.defaultDescription,
    images: [{ url: ogImage, width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Web & mobil uygulama geliştirici`,
    description: siteConfig.defaultDescription,
    creator: siteConfig.twitterHandle,
    images: [ogImage],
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
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    other: {
      rel: "apple-touch-icon-precomposed",
      url: "/apple-touch-icon-precomposed.png",
    },
  },
  alternates: { canonical: siteUrl },
  ...(verificationMeta ? { verification: verificationMeta } : {}),
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: siteConfig.name,
      alternateName: ["Sencer", "sencer gök"],
      url: siteUrl,
      image: ogImage,
      sameAs: [
        "https://github.com/sencergok",
        "https://www.linkedin.com/in/sencergok",
        "https://x.com/sencerdev",
        siteConfig.appStoreDeveloperUrl,
      ],
      jobTitle: "Web & Mobil Uygulama Geliştirici",
      worksFor: { "@type": "Organization", name: "Freelance" },
      alumniOf: { "@type": "Organization", name: "Gazi Üniversitesi" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ankara",
        addressCountry: "TR",
      },
      knowsAbout: [
        "Web Development",
        "Mobile App Development",
        "Next.js",
        "Java Spring Boot",
        "SwiftUI",
        "React",
        "React Native",
        "Swift",
        "iOS Development",
        "TypeScript",
        "REST API",
        "UI Design",
      ],
      hasOccupation: {
        "@type": "Occupation",
        name: "Software Developer",
        skills:
          "Next.js, Java Spring Boot, SwiftUI, React, React Native, Web ve mobil uygulama geliştirme, TypeScript, iOS",
        occupationLocation: { "@type": "City", name: "Ankara, Turkey" },
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: `${siteConfig.name} — Portfolio`,
      alternateName: `${siteConfig.name} Portfolio`,
      description: siteConfig.defaultDescription,
      inLanguage: "tr-TR",
      publisher: { "@id": `${siteUrl}/#person` },
      copyrightHolder: { "@id": `${siteUrl}/#person` },
      mainEntity: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Blog",
      "@id": `${siteUrl}/blog/#blog`,
      url: `${siteUrl}/blog`,
      name: `${siteConfig.name} Blog`,
      description:
        "Frontend ve mobil yazılım geliştirme, React, iOS ve teknoloji üzerine yazılar",
      publisher: { "@id": `${siteUrl}/#person` },
      author: { "@id": `${siteUrl}/#person` },
      inLanguage: "tr-TR",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: `${siteConfig.name} — Yazılım geliştirme`,
      url: siteUrl,
      areaServed: { "@type": "Country", name: "Turkey" },
      provider: { "@id": `${siteUrl}/#person` },
      serviceType: ["Web geliştirme", "Mobil uygulama geliştirme", "Frontend geliştirme"],
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="tr"
      className={`scroll-smooth ${GeistSans.variable} ${GeistMono.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#fafaf9" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#1c1917" media="(prefers-color-scheme: dark)" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}

import { Suspense } from "react"
import type { Metadata } from "next"
import { getBlogPosts } from "@/services/blog"
import BlogList from "@/components/sections/BlogList"
import { siteConfig, siteUrl } from "@/lib/site-config"

const blogOg = `${siteUrl}/opengraph-image`

function BlogLoading() {
  return (
    <section className="py-20 bg-surface-muted">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border-subtle bg-surface-elevated overflow-hidden premium-ring"
            >
              <div className="h-48 bg-surface-muted animate-pulse" />
              <div className="p-6 space-y-4">
                <div className="w-full h-4 bg-border-subtle rounded animate-pulse" />
                <div className="w-3/4 h-4 bg-border-subtle rounded animate-pulse" />
                <div className="w-1/2 h-4 bg-border-subtle rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Blog Content Component
async function BlogContent() {
  try {
    const posts = await getBlogPosts()
    
    return <BlogList posts={posts} />
  } catch (error) {
    console.error('Error loading blog content:', error)
    
    return (
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-medium text-foreground mb-4">
            Blog şu an yüklenemiyor
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
            İçerik kaynağına bağlanırken bir sorun oluştu. Lütfen daha sonra tekrar deneyin.
          </p>
        </div>
      </section>
    )
  }
}

const blogTitle = `Blog — ${siteConfig.name} | Frontend, mobil ve iOS yazıları`
const blogDescription =
  "Frontend, React, React Native, Swift ve Next.js üzerine deneyimler, notlar ve rehber içerikler."

export const metadata: Metadata = {
  title: blogTitle,
  description: blogDescription,
  authors: [{ name: siteConfig.name, url: siteUrl }],
  openGraph: {
    type: "website",
    url: `${siteUrl}/blog`,
    title: blogTitle,
    description: blogDescription,
    images: [{ url: blogOg, width: 1200, height: 630, alt: `${siteConfig.name} Blog` }],
  },
  twitter: {
    card: "summary_large_image",
    title: blogTitle,
    description: blogDescription,
    images: [blogOg],
    creator: siteConfig.twitterHandle,
  },
  alternates: { canonical: `${siteUrl}/blog` },
}

// Main Blog Page Component
export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Blog Hero Section */}
      {/* Blog Posts Section with Suspense */}
      <Suspense fallback={<BlogLoading />}>
        <BlogContent/>
      </Suspense>
    </main>
  )
}

// ISR Configuration
export const revalidate = 3600
export const dynamic = "force-static"
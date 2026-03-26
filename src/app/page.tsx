import { Suspense } from "react"
import type { Metadata } from "next"

import HeroSection from "@/components/sections/HeroSection"
import AboutSection from "@/components/sections/AboutSection"
import InteractiveCodeSection from "@/components/sections/InteractiveCodeSection"
import ProjectsSectionContentful from "@/components/sections/ProjectsSectionContentful"
import ContactSection from "@/components/sections/ContactSection"

import { getFeaturedProjects } from "@/services/projects"
import { siteConfig, siteUrl } from "@/lib/site-config"

function ProjectsLoading() {
  return (
    <section className="py-24 bg-surface-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div className="h-4 w-28 bg-border-subtle rounded-full animate-pulse mx-auto mb-6" />
          <div className="h-10 bg-border-subtle rounded-lg animate-pulse mb-4" />
          <div className="h-5 bg-border-subtle/80 rounded-lg animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border-subtle bg-surface-elevated overflow-hidden premium-ring"
            >
              <div className="h-48 bg-surface-muted animate-pulse" />
              <div className="p-6 space-y-4">
                <div className="h-4 bg-border-subtle rounded animate-pulse" />
                <div className="h-4 w-[85%] bg-border-subtle rounded animate-pulse" />
                <div className="h-4 w-1/2 bg-border-subtle rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

async function ProjectsSection() {
  try {
    const projects = await getFeaturedProjects()

    return (
      <ProjectsSectionContentful
        projects={projects}
        title="Hayallerimi Kodladığım Uygulamalar"
        description="Fikirleri ürüne dönüştürüyorum; App Store'da yayınlanan uygulamalarımla geniş bir kullanıcı kitlesine ulaşıyorum."
        showAllProjectsLink={true}
      />
    )
  } catch (error) {
    console.error("Error loading projects:", error)

    return (
      <section className="py-24 bg-surface-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-medium text-foreground mb-4">
            Projeler şu an yüklenemiyor
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
            İçerik kaynağına bağlanırken bir sorun oluştu. Bir süre sonra tekrar deneyebilirsiniz.
          </p>
        </div>
      </section>
    )
  }
}

const homeTitle =
  "Sencer Gök — Web & mobil uygulama geliştirici | Next.js, Spring Boot, SwiftUI | Ankara"

export const metadata: Metadata = {
  title: homeTitle,
  description: `${siteConfig.defaultDescription} App Store'da 7+ uygulama, 10K+ kullanıcı. Ankara; uzaktan iş birliğine açık.`,
  alternates: { canonical: siteUrl },
  openGraph: {
    url: siteUrl,
    title: homeTitle,
    description: siteConfig.defaultDescription,
  },
}

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <HeroSection />
      <AboutSection />
      <InteractiveCodeSection />
      <Suspense fallback={<ProjectsLoading />}>
        <ProjectsSection />
      </Suspense>
      <ContactSection />
    </main>
  )
}

export const revalidate = 3600
export const dynamic = "force-static"
export const fetchCache = "force-cache"

'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { ExternalLink, Globe } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { ProjectEntry } from '@/types/contentful'
import { appStoreDeveloperUrl } from '@/lib/site-config'

interface ProjectsSectionProps {
  projects: ProjectEntry[]
  title?: string
  description?: string
  showAllProjectsLink?: boolean
}

export default function ProjectsSectionContentful({
  projects,
  title = "Seçilmiş Çalışmalar",
  description = "Üzerinde çalıştığım bazı projelerden kısa bir seçki.",
  showAllProjectsLink = true
}: ProjectsSectionProps) {
  const ref = useRef<HTMLElement>(null)

  // removed variants for simpler static transitions

  // Helper function to get asset URL safely
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getAssetUrl = (asset: any): string => {
    if (asset?.url) return asset.url
    if (asset?.fields?.file?.url) return `https:${asset.fields.file.url}`
    return ''
  }

  // previously used for colored fallbacks

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'short'
    })
  }

  if (!projects || projects.length === 0) {
    return (
      <section id="projects" className="py-24 bg-surface-muted">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            Şu anda listelenecek proje bulunmuyor.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section id="projects" ref={ref} className="border-t border-border-subtle bg-surface-muted py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="mono-label text-muted-foreground mb-6">Öne çıkan projeler</div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-[3.25rem] font-normal text-foreground mb-6 tracking-tight">
            {title}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {description}
          </p>
        </div>

        {/* Featured project + compact list */}
        {projects.length > 0 && (
          <div className="space-y-12">
            {/* Featured */}
            {(() => {
              const featured = projects[0]
              return (
                <Card className="premium-ring overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated/95 backdrop-blur-sm transition-colors hover:border-accent-premium/25 dark:hover:border-accent-premium-muted/20">
                  <div className="flex flex-col md:flex-row">
                    <div className="relative md:w-1/2 aspect-video md:aspect-auto">
                      {getAssetUrl(featured.thumbnail) || getAssetUrl(featured.images?.[0]) ? (
                        <Image
                          src={getAssetUrl(featured.thumbnail) || getAssetUrl(featured.images?.[0]) || ''}
                          alt={featured.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-surface-muted" />
                      )}
                    </div>
                    <div className="md:w-1/2 p-6 md:p-8 flex flex-col gap-4">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                        <span className="rounded-md border border-border-subtle bg-surface-muted px-2 py-0.5 text-foreground/90">
                          {featured.category}
                        </span>
                        <span>•</span>
                        <span className="mono-number">{formatDate(featured.releaseDate)}</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-3 tracking-tight">
                        {featured.title}
                      </h3>
                      <p className="text-muted-foreground line-clamp-3 leading-relaxed">{featured.description}</p>
                      {featured.technologies && featured.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {(Array.isArray(featured.technologies) ? featured.technologies : []).slice(0, 5).map((tech, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs px-2 py-0.5 border-border-subtle bg-background/80">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      )}
                      <div className="flex gap-2 pt-2">
                        {featured.appStoreUrl && (
                          <Button asChild size="sm" className="cursor-pointer">
                            <a href={featured.appStoreUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center">
                              <ExternalLink size={14} className="mr-1" />
                              App Store
                            </a>
                          </Button>
                        )}
                        {featured.githubUrl && (
                          <Button asChild size="sm" variant="outline" className="cursor-pointer">
                            <a href={featured.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })()}

            {/* Compact list */}
            {projects.length > 1 && (
              <div className="space-y-4">
                <div className="mono-label text-muted-foreground mb-2">Diğer projeler</div>
                <h4 className="mb-4 text-lg font-semibold tracking-tight text-foreground">Liste</h4>
                <ul className="max-h-96 divide-y divide-border-subtle overflow-y-auto rounded-xl border border-border-subtle bg-surface-elevated/90 backdrop-blur-sm">
                  {projects.slice(1).map((p) => (
                    <li key={p.id} className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-md bg-surface-muted">
                          {getAssetUrl(p.thumbnail) || getAssetUrl(p.images?.[0]) ? (
                            <Image src={getAssetUrl(p.thumbnail) || getAssetUrl(p.images?.[0]) || ''} alt={p.title} fill className="object-cover" />
                          ) : null}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span className="rounded-md border border-border-subtle bg-surface-muted px-2 py-0.5 text-foreground/90">
                              {p.category}
                            </span>
                            <span>•</span>
                            <span>{formatDate(p.releaseDate)}</span>
                          </div>
                          <div className="truncate text-sm font-medium text-foreground">{p.title}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          {p.appStoreUrl && (
                            <a href={p.appStoreUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-accent-premium hover:underline dark:text-accent-premium-muted">App Store</a>
                          )}
                          {p.githubUrl && (
                            <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:text-foreground hover:underline">GitHub</a>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Call to Action */}
        {showAllProjectsLink && (
          <div className="text-center mt-14">
            <div className="mx-auto max-w-2xl rounded-2xl border border-border-subtle bg-surface-elevated/95 p-8 backdrop-blur-sm premium-ring">
              <h3 className="mb-4 font-display text-2xl font-normal tracking-tight text-foreground md:text-3xl">
                Tüm Uygulamalarım
              </h3>
              <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
                App Store&apos;da yayınlanan projelerimi keşfedin.
              </p>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="cursor-pointer"
              >
                <Button 
                  size="lg" 
                  className="cursor-pointer rounded-xl px-8 py-3 text-base font-semibold shadow-md transition-all bg-primary text-primary-foreground hover:bg-primary/90"
                  asChild
                >
                  <a 
                    href={appStoreDeveloperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2"
                  >
                    <Globe size={20} />
                    <span>App Store&apos;da Keşfet</span>
                    <ExternalLink size={16} />
                  </a>
                </Button>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
} 
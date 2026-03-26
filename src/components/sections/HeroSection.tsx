"use client"

import { ExternalLink, ArrowRight } from "lucide-react"
import { appStoreDeveloperUrl } from "@/lib/site-config"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useRef } from "react"

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)

  const skills = [
    "Next.js",
    "Java Spring Boot",
    "SwiftUI",
    "React",
    "React Native",
    "TypeScript",
  ]

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-b border-border-subtle grain-overlay"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_-20%,oklch(0.72_0.12_62/0.18),transparent)] dark:bg-[radial-gradient(ellipse_80%_60%_at_70%_-20%,oklch(0.55_0.11_55/0.25),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-accent-premium/10 blur-3xl dark:bg-accent-premium/15"
        aria-hidden
      />

      <div className="container relative mx-auto px-4 pt-32 pb-28 md:pb-32">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:items-center">
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-surface-elevated/80 px-4 py-2 mono-label text-muted-foreground backdrop-blur-sm">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent-premium shadow-[0_0_12px_oklch(0.55_0.11_55/0.6)]" />
                Yeni projeler için müsait
              </div>
            </div>
            <h1 className="font-display text-4xl font-normal leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[3.35rem] lg:leading-[1.06]">
              Sade, hızlı ve kullanıcı odaklı{" "}
              <span className="text-accent-premium dark:text-accent-premium-muted">ürünler</span>{" "}
              geliştiriyorum.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              <span className="text-foreground/95">
                Web ve mobil uygulama
              </span>{" "}
              geliştiriyorum; ölçeklenebilir arayüzler ve sürdürülebilir mimariye odaklanıyorum.
              Özellikle{" "}
              <span className="font-medium text-accent-premium dark:text-accent-premium-muted">
                Next.js
              </span>
              ,{" "}
              <span className="font-medium text-accent-premium dark:text-accent-premium-muted">
                Java Spring Boot
              </span>{" "}
              ve{" "}
              <span className="font-medium text-accent-premium dark:text-accent-premium-muted">
                SwiftUI
              </span>{" "}
              ile projeler hayata geçiriyorum.
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="border-border-subtle bg-surface-elevated/90 px-3 py-1.5 text-xs font-normal text-foreground/90 backdrop-blur-sm hover:border-accent-premium/40 hover:bg-muted/50"
                >
                  {skill}
                </Badge>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                size="lg"
                className="rounded-xl bg-primary text-primary-foreground shadow-md hover:bg-primary/90 dark:shadow-lg"
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                İletişime geç
                <ArrowRight className="ml-2" size={18} />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-xl border-border-subtle bg-transparent hover:bg-muted/50"
                onClick={() => {
                  const link = document.createElement("a")
                  link.href = "/SencerGok_Ozgecmis.pdf"
                  link.download = "SencerGok_Ozgecmis.pdf"
                  link.target = "_blank"
                  document.body.appendChild(link)
                  link.click()
                  document.body.removeChild(link)
                }}
              >
                Özgeçmiş
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="premium-ring rounded-2xl border border-border-subtle bg-surface-elevated/90 p-8 backdrop-blur-sm dark:bg-surface/80">
              <div className="mb-8 flex items-center justify-between gap-4">
                <div>
                  <div className="mono-label mb-2 text-muted-foreground">App Store</div>
                  <div className="font-display text-3xl text-foreground">7+ uygulama</div>
                </div>
                <a
                  href={appStoreDeveloperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center text-sm font-medium text-accent-premium hover:text-accent-premium-muted dark:text-accent-premium-muted dark:hover:text-accent-premium"
                >
                  Tümünü gör
                  <ExternalLink className="ml-1.5" size={14} />
                </a>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-border-subtle bg-surface-muted/80 p-5 dark:bg-surface-muted/50">
                  <div className="mono-number mb-1 text-2xl font-semibold text-foreground md:text-3xl">
                    10K+
                  </div>
                  <div className="mono-label text-muted-foreground">Kullanıcı</div>
                </div>
                <div className="rounded-xl border border-border-subtle bg-surface-muted/80 p-5 dark:bg-surface-muted/50">
                  <div className="mono-number mb-1 text-2xl font-semibold text-foreground md:text-3xl">
                    3+
                  </div>
                  <div className="mono-label text-muted-foreground">Yıl</div>
                </div>
                <div className="rounded-xl border border-border-subtle bg-surface-muted/80 p-5 dark:bg-surface-muted/50">
                  <div className="mono-number mb-1 text-2xl font-semibold text-foreground md:text-3xl">
                    7+
                  </div>
                  <div className="mono-label text-muted-foreground">Uygulama</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

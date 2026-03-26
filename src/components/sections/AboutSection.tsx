'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Code,
  Smartphone,
  Globe,
  Users,
  Award,
  TrendingUp,
  Target,
  Gauge,
  Code2,
  MessagesSquare,
} from "lucide-react"
import { Card } from '@/components/ui/card'

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  /** Yetkinlik alanları — kurumsal özgeçmiş / teknik profil düzeni */
  const competencyDomains = [
    {
      index: "01",
      title: "Web ve arayüz geliştirme",
      summary:
        "Next.js odaklı tam yığın web uygulamaları; bileşen mimarisi ve tarayıcıda performans.",
      icon: Globe,
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "HTML5 & CSS",
      ],
    },
    {
      index: "02",
      title: "Mobil uygulama",
      summary:
        "SwiftUI ve native iOS ile birlikte çapraz platform; mağaza ve sürüm süreçleri.",
      icon: Smartphone,
      stack: [
        "SwiftUI",
        "Swift",
        "React Native",
        "iOS",
        "App Store Connect",
        "Mobil arayüz tasarımı",
      ],
    },
    {
      index: "03",
      title: "Altyapı, veri ve iş akışı",
      summary:
        "Java Spring Boot ile servis katmanı; API, veri ve sürüm kontrolü ile uçtan uca teslim.",
      icon: Code,
      stack: [
        "Java Spring Boot",
        "REST API",
        "Supabase",
        "Firebase",
        "Git",
        "GitHub",
        "Figma",
      ],
    },
  ] as const

  const achievements = [
    {
      icon: Award,
      title: "7+ mobil uygulama",
      description: "App Store'da yayınlanan ürünler",
      color: "text-foreground",
      bgColor: "bg-surface-muted border border-border-subtle",
    },
    {
      icon: Users,
      title: "10K+ kullanıcı",
      description: "Canlı ortamda erişilen kullanıcı hacmi",
      color: "text-foreground",
      bgColor: "bg-surface-muted border border-border-subtle",
    },
    {
      icon: TrendingUp,
      title: "3+ yıl deneyim",
      description: "Frontend ve mobil ürün geliştirmede süreklilik",
      color: "text-foreground",
      bgColor: "bg-surface-muted border border-border-subtle",
    },
  ]

  const priorities = [
    {
      icon: Target,
      title: "Net kapsam",
      description:
        "Önce problemi ve başarı ölçütünü netleştiririm; MVP ile başlayıp gerektiğinde genişletmeyi tercih ederim.",
    },
    {
      icon: Gauge,
      title: "Hız ve erişilebilirlik",
      description:
        "Yükleme süresi, etkileşim akıcılığı ve temel erişilebilirlik (klavye, kontrast, anlamlı etiketler) ihmal edilmez.",
    },
    {
      icon: Code2,
      title: "Bakımı kolay kod",
      description:
        "Tip güvenliği, okunur yapı ve tutarlı bileşenler; ileride değişiklik yapılacak kod bugün aceleyle yazılmaz.",
    },
    {
      icon: MessagesSquare,
      title: "Düzenli iletişim",
      description:
        "Blokajları gizlemem; kısa aralıklarla durum paylaşır, kararları birlikte netleştiririm.",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <section id="about" ref={ref} className="py-24 bg-background border-t border-border-subtle">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-20"
        >
          <motion.div variants={itemVariants}>
            <div className="mono-label text-muted-foreground mb-6">Çalışma prensipleri</div>
          </motion.div>
          <motion.h2 
            variants={itemVariants}
            className="font-display text-4xl md:text-5xl lg:text-[3.25rem] font-normal text-foreground mb-6 tracking-tight"
          >
            Nasıl çalışırım
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Hedefe odaklı, sade ve sürdürülebilir çözümler üretirim. Ölçeklenebilirlik, performans ve erişilebilirlik önceliğimdir.
          </motion.p>
        </motion.div>

        {/* Öncelikler: tek blok, tekrarsız başlık */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-20"
        >
          <motion.div variants={itemVariants} className="mb-10 max-w-2xl">
            <div className="mono-label mb-3 text-muted-foreground">Öncelikler</div>
            <h3 className="font-display mb-3 text-2xl font-normal tracking-tight text-foreground md:text-3xl">
              Ürün ve kod tarafında neye dikkat ediyorum
            </h3>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              Kart yığını yerine somut davranışlar: aşağıdakiler her projede kontrol listem gibi.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {priorities.map((item) => (
              <motion.div key={item.title} variants={itemVariants} className="group">
                <div className="flex h-full gap-4 rounded-xl border border-border-subtle bg-surface-muted/40 p-5 transition-colors hover:border-accent-premium/30 hover:bg-surface-elevated/60 dark:hover:border-accent-premium-muted/25">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-background/80 text-accent-premium dark:text-accent-premium-muted">
                    <item.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display mb-2 text-base font-medium tracking-tight text-foreground">
                      {item.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground md:text-[0.9375rem]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-20 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {achievements.map((achievement) => (
            <motion.div 
              key={achievement.title} 
              variants={itemVariants}
              className="cursor-default"
            >
              <Card className="p-8 h-full border border-border-subtle rounded-2xl bg-surface-elevated/80 backdrop-blur-sm hover:border-accent-premium/20 transition-colors">
                <div className="space-y-5">
                  <div className={`w-14 h-14 rounded-xl ${achievement.bgColor} flex items-center justify-center`}>
                    <achievement.icon className={`w-7 h-7 ${achievement.color}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Teknik profil — tek panel, resmi düzen */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-10"
        >
          <motion.div variants={itemVariants} className="mx-auto max-w-3xl text-center">
            <div className="mono-label mb-4 text-muted-foreground">Teknik profil</div>
            <h3 className="font-display mb-4 text-3xl font-normal tracking-tight text-foreground md:text-4xl">
              Yetkinlik alanları ve teknolojiler
            </h3>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              İhtiyaca göre yığın seçilir; aşağıda yoğun şekilde kullandığım başlıca araç ve
              platformlar özetlenmektedir.
            </p>
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="premium-ring overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated/60 shadow-sm backdrop-blur-sm dark:bg-surface/40">
              <div className="grid divide-y divide-border-subtle lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                {competencyDomains.map((domain) => (
                  <div
                    key={domain.index}
                    className="flex flex-col p-8 md:p-9 lg:p-10"
                  >
                    <div className="mb-6 flex items-start justify-between gap-4 border-b border-border-subtle pb-6">
                      <div className="min-w-0">
                        <span className="mono-number text-xs text-muted-foreground/80">
                          {domain.index}
                        </span>
                        <h4 className="font-display mt-2 text-lg font-medium leading-snug tracking-tight text-foreground md:text-xl">
                          {domain.title}
                        </h4>
                      </div>
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-background/90 text-accent-premium dark:text-accent-premium-muted"
                        aria-hidden
                      >
                        <domain.icon className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                    </div>
                    <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                      {domain.summary}
                    </p>
                    <ul className="mt-auto space-y-2.5 border-t border-border-subtle pt-6">
                      {domain.stack.map((tech) => (
                        <li key={tech} className="flex items-start gap-3 text-foreground/95">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-premium/50 dark:bg-accent-premium-muted/45"
                            aria-hidden
                          />
                          <span className="font-mono text-[0.8125rem] leading-snug tracking-tight">
                            {tech}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-muted-foreground md:text-sm">
              Liste tüm kullanılan teknolojileri kapsamak zorunda değildir; proje kapsamına göre
              ek araçlar ve kütüphaneler devreye alınabilir.
            </p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
} 
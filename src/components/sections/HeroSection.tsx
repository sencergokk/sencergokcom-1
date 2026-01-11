'use client'

import { ExternalLink, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useRef } from 'react'

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)

  const skills = [
    "React & Next.js 🚀",
    "React Native 📱", 
    "TypeScript 💪", 
    "Swift & SwiftUI 🍎",
    "Node.js ⚡",
    "UI/UX Design 🎨"
  ]

  // intentionally simplified hero; fun facts removed

  return (
    <section ref={ref} className="relative overflow-hidden border-b border-gray-100 dark:border-gray-800">
      <div className="container mx-auto px-4 pt-32 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 mono-label text-gray-500 dark:text-gray-400">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                YENİ PROJELER İÇİN MÜSAİT
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 dark:text-white leading-[1.1]">
              Sade, hızlı ve kullanıcı odaklı ürünler geliştiriyorum.
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
              React, React Native ve Swift ile modern arayüzler ve App Store&apos;da yayınlanan mobil uygulamalar.
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill} variant="outline" className="px-3 py-1.5 text-xs border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  {skill}
                </Badge>
              ))}
            </div>
            <div className="flex items-center gap-4 pt-4">
              <Button
                size="lg"
                className="rounded-lg bg-gray-900 text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 transition-all duration-200 shadow-sm hover:shadow-md"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                İletişime Geç
                <ArrowRight className="ml-2" size={18} />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-lg border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                onClick={() => {
                  const link = document.createElement('a')
                  link.href = '/SencerGok_Ozgecmis.pdf'
                  link.download = 'SencerGok_Ozgecmis.pdf'
                  link.target = '_blank'
                  document.body.appendChild(link)
                  link.click()
                  document.body.removeChild(link)
                }}
              >
                Özgeçmiş
              </Button>
            </div>
          </div>
          {/* Right: Stats Panel */}
          <div className="relative">
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <div className="mono-label text-gray-500 dark:text-gray-400 mb-2">UYGULAMA MAĞAZASI</div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">7+ Uygulama</div>
                </div>
                <a
                  href="https://apps.apple.com/us/developer/sencer-gok/id1777568061"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  Tümünü Gör
                  <ExternalLink className="ml-1.5" size={14} />
                </a>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                  <div className="mono-number text-3xl font-bold text-gray-900 dark:text-white mb-1">10K+</div>
                  <div className="mono-label text-gray-500 dark:text-gray-400">KULLANICI</div>
                </div>
                <div className="p-5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                  <div className="mono-number text-3xl font-bold text-gray-900 dark:text-white mb-1">3+</div>
                  <div className="mono-label text-gray-500 dark:text-gray-400">YIL</div>
                </div>
                <div className="p-5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                  <div className="mono-number text-3xl font-bold text-gray-900 dark:text-white mb-1">7+</div>
                  <div className="mono-label text-gray-500 dark:text-gray-400">UYGULAMA</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 
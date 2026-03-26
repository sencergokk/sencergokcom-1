'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail, ExternalLink, ChevronRight } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { appStoreDeveloperUrl } from '@/lib/site-config'

/** App Store geliştirici sayfasındaki uygulamalarla uyumlu liste */
const storeApps = [
  'YDS Sınav Soruları',
  'KPSS GO',
  'Speaker Cleaner',
  'İlaç Takibi & Hatırlatıcı',
  'Notishine',
  'EhliyetBox',
  'Cooka AI',
  'MasalAI',
] as const

export default function Footer() {
  const pathname = usePathname()

  // Ana sayfa için relative linkler, diğer sayfalar için absolute linkler
  const getQuickLinks = () => {
    const isHomePage = pathname === '/'
    return [
      { name: 'Hakkımda', href: isHomePage ? '#about' : '/#about', emoji: '🙋‍♂️', download: false },
      { name: 'Eserlerim', href: isHomePage ? '#projects' : '/#projects', emoji: '🎨', download: false },
      { name: 'Selam De!', href: isHomePage ? '#contact' : '/#contact', emoji: '👋', download: false },
      { name: 'CV İndir', href: '/SencerGok_Ozgecmis.pdf', emoji: '📄', download: true }
  ]
  }

  const quickLinks = getQuickLinks()

  const socialLinks = [
    {
      name: 'GitHub',
      href: 'https://github.com/sencergok',
      icon: Github,
      color: "hover:text-foreground",
      description: 'Open source projelerim'
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/sencergok',
      icon: Linkedin,
      color: "hover:text-accent-premium dark:hover:text-accent-premium-muted",
      description: 'Profesyonel network'
    },
    {
      name: 'Twitter',
      href: 'https://x.com/sencerdev',
      icon: Twitter,
      color: "hover:text-muted-foreground",
      description: 'Günlük düşüncelerim'
    },
    {
      name: 'Email',
      href: 'mailto:sencergok@outlook.com',
      icon: Mail,
      color: "hover:text-accent-premium",
      description: 'Direkt iletişim'
    }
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
    <footer className="relative border-t border-border-subtle bg-surface-muted text-foreground">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-premium/35 to-transparent dark:via-accent-premium-muted/30"
        aria-hidden
      />
      <div className="container mx-auto px-4 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {/* About Section */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <div className="mb-8">
              <motion.h3
                className="font-display text-2xl font-normal mb-3 tracking-tight"
                whileHover={{ scale: 1.01 }}
              >
                Sencer Gök
              </motion.h3>
              <p className="text-muted-foreground leading-relaxed max-w-sm">
                Frontend ve mobil uygulama geliştirici. Sade, hızlı ve kullanıcı odaklı ürünler.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-border-subtle bg-surface-elevated/80 p-4 text-center backdrop-blur-sm">
                <div className="mono-number mb-1 text-2xl font-semibold text-foreground">7+</div>
                <div className="mono-label text-muted-foreground">Uygulama</div>
              </div>
              <div className="rounded-xl border border-border-subtle bg-surface-elevated/80 p-4 text-center backdrop-blur-sm">
                <div className="mono-number mb-1 text-2xl font-semibold text-foreground">10K+</div>
                <div className="mono-label text-muted-foreground">Kullanıcı</div>
              </div>
              <div className="rounded-xl border border-border-subtle bg-surface-elevated/80 p-4 text-center backdrop-blur-sm">
                <div className="mono-number mb-1 text-2xl font-semibold text-foreground">3+</div>
                <div className="mono-label text-muted-foreground">Yıl</div>
              </div>
            </div>
          </motion.div>

          {/* Mobile Apps */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <div className="mono-label text-muted-foreground mb-3">Mobil uygulamalar</div>
            <h4 className="font-display text-xl font-normal mb-6 tracking-tight">Uygulamalar</h4>
            <div className="space-y-2">
              {storeApps.map((name, index) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ x: 5, scale: 1.02 }}
                  className="flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-200 cursor-default hover:text-foreground"
                >
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-accent-premium/55 dark:text-accent-premium-muted/60" aria-hidden />
                  <span>{name}</span>
                </motion.div>
              ))}
            </div>
            <motion.a
              href={appStoreDeveloperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 mt-4 text-sm text-foreground/90 hover:text-accent-premium dark:hover:text-accent-premium-muted transition-colors duration-200 cursor-pointer"
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>App Store&apos;da Tümünü Gör</span>
              <ExternalLink size={14} />
            </motion.a>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <div className="mono-label text-muted-foreground mb-3">Hızlı linkler</div>
            <h4 className="font-display text-xl font-normal mb-6 tracking-tight">Keşfet</h4>
            <div className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ x: 5, scale: 1.02 }}
                >
                  <a
                    href={link.href}
                    className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer"
                    {...(link.download && { 
                      download: true, 
                      target: '_blank',
                      rel: 'noopener noreferrer'
                    })}
                  >
                    <span className="text-base">{link.emoji}</span>
                    <span>{link.name}</span>
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Social & Contact */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <div className="mono-label text-muted-foreground mb-3">İletişim</div>
            <h4 className="font-display text-xl font-normal mb-6 tracking-tight">Bağlantı</h4>
            <div className="space-y-3 mb-6">
              {socialLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer"
                >
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center space-x-3 text-muted-foreground ${link.color} transition-all duration-200 group`}
                  >
                    <div className="w-8 h-8 rounded-lg border border-border-subtle bg-surface-elevated flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                      <link.icon size={16} />
                    </div>
                    <div>
                      <div className="text-sm font-medium">{link.name}</div>
                      <div className="text-xs text-muted-foreground/80">{link.description}</div>
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>
            {/* Status */}
            <div className="p-4 rounded-xl border border-border-subtle bg-surface-elevated/90">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-accent-premium animate-pulse shadow-[0_0_10px_oklch(0.55_0.11_55/0.5)]" />
                <span className="text-sm font-medium text-foreground">Yeni projelere açık</span>
              </div>
              <p className="text-sm text-muted-foreground">Kısa sürede geri dönüş yaparım.</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border-subtle bg-background/60">
        <div className="container mx-auto px-4 py-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0"
          >
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>© {new Date().getFullYear()} Sencer Gök</span>
              <span className="text-border-subtle">·</span>
              <span>Next.js</span>
            </div>

            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <motion.span
                className="flex items-center space-x-1 cursor-default"
                whileHover={{ scale: 1.05 }}
              >
                <span>🇹🇷 Türkiye</span>
              </motion.span>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
} 
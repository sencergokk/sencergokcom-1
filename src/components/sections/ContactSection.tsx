'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Phone, MapPin, Send, Clock, CheckCircle, FileText, Heart } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'sencergok@outlook.com',
      href: 'mailto:sencergok@outlook.com',
      color: "text-foreground",
      bgColor: "bg-surface-muted border border-border-subtle",
      description: "En hızlı ulaşım yolu",
    },
    {
      icon: Phone,
      title: 'Telefon',
      value: '+90 545 810 7460',
      href: 'tel:+905458107460',
      color: "text-foreground",
      bgColor: "bg-surface-muted border border-border-subtle",
      description: "Acil durumlar için",
    },
    {
      icon: MapPin,
      title: 'Konum',
      value: "Ankara, Türkiye",
      href: "#",
      color: "text-accent-premium dark:text-accent-premium-muted",
      bgColor: "bg-surface-muted border border-border-subtle",
      description: "Uzaktan iş birliğine açığım",
    }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Form verilerini API'ye gönder
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (response.ok) {
        // Başarılı gönderim
    setIsSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
        console.log('✅ Form başarıyla gönderildi:', result)
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000)
      } else {
        // Hata durumu
        console.error('❌ Form gönderim hatası:', result)
        alert(result.error || 'Mesaj gönderilirken bir hata oluştu.')
      }
    } catch (error) {
      console.error('❌ Network error:', error)
      alert('Bağlantı hatası! Lütfen internet bağlantınızı kontrol edin.')
    } finally {
      setIsSubmitting(false)
    }
  }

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
    <section id="contact" ref={ref} className="border-t border-border-subtle bg-background py-24">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-20"
        >
          <motion.div variants={itemVariants}>
            <div className="mono-label text-muted-foreground mb-6">İletişime geç</div>
          </motion.div>
          <motion.h2 
            variants={itemVariants}
            className="font-display text-4xl md:text-5xl lg:text-[3.25rem] font-normal text-foreground mb-6 tracking-tight"
          >
            İletişim
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Projeniz için hızlı bir görüşme planlayalım.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-8"
          >
            <motion.div variants={itemVariants}>
              <div className="mono-label text-muted-foreground mb-4">İletişim bilgileri</div>
              <h3 className="mb-8 font-display text-2xl font-normal tracking-tight text-foreground md:text-3xl">
                Doğrudan ulaşım
              </h3>
            </motion.div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((contact) => (
                <motion.div
                  key={contact.title}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 5, rotate: 1 }}
                  transition={{ duration: 0.2 }}
                  className="cursor-pointer"
                >
                  <Card className="rounded-2xl border border-border-subtle bg-surface-elevated/90 p-6 backdrop-blur-sm transition-colors hover:border-accent-premium/25 dark:hover:border-accent-premium-muted/20">
                    <a 
                      href={contact.href}
                      className="flex items-center space-x-4 group"
                    >
                      <div className={`w-12 h-12 rounded-xl ${contact.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                        <contact.icon className={`w-6 h-6 ${contact.color}`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="mb-1 font-semibold text-foreground transition-colors duration-200 group-hover:text-accent-premium dark:group-hover:text-accent-premium-muted">
                          {contact.title}
                        </h4>
                        <p className="text-muted-foreground transition-colors duration-200 group-hover:text-foreground">
                          {contact.value}
                        </p>
                        <p className="mt-1.5 text-xs text-muted-foreground/80">
                          {contact.description}
                        </p>
                      </div>
                    </a>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Compact Info Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Response Time */}
              <motion.div 
                variants={itemVariants}
                className="rounded-xl border border-border-subtle bg-surface-muted/80 p-4 backdrop-blur-sm"
              >
                <div className="mb-2 flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <h4 className="text-sm font-semibold text-foreground">Yanıt süresi</h4>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Genellikle{" "}
                  <span className="font-semibold text-accent-premium dark:text-accent-premium-muted">
                    24 saat
                  </span>{" "}
                  içinde dönüş yapıyorum.
                </p>
              </motion.div>

              {/* Availability */}
              <motion.div 
                variants={itemVariants}
                className="rounded-xl border border-border-subtle bg-surface-muted/80 p-4 backdrop-blur-sm"
              >
                <div className="mb-2 flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  <h4 className="text-sm font-semibold text-foreground">Müsaitlik</h4>
                </div>
                <div className="mb-1 flex items-center space-x-2">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-accent-premium shadow-[0_0_8px_oklch(0.55_0.11_55/0.5)]" />
                  <span className="text-xs font-medium text-foreground">Yeni projelere açık</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Özellikle net kapsamlı ve ürün odaklı projelere ilgi duyuyorum.
                </p>
              </motion.div>

              {/* Fun Facts */}
              <motion.div 
                variants={itemVariants}
                className="rounded-xl border border-border-subtle bg-surface-muted/80 p-4 backdrop-blur-sm"
              >
                <div className="mb-2 flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <h4 className="text-sm font-semibold text-foreground">Not</h4>
                </div>
                <p className="text-xs text-muted-foreground">
                  Mesajınızı mümkün olduğunca detaylı yazmanız, doğru teklif ve süre için yardımcı olur.
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.div variants={itemVariants}>
              <Card className="rounded-2xl border border-border-subtle bg-surface-elevated/95 p-8 backdrop-blur-sm premium-ring">
                <div className="mb-8">
                  <div className="mono-label mb-3 text-muted-foreground">Mesaj gönder</div>
                  <h3 className="font-display text-2xl font-normal tracking-tight text-foreground">
                    Bana yazın
                  </h3>
                </div>

                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4 dark:border-emerald-400/20 dark:bg-emerald-500/15"
                  >
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span className="font-medium text-emerald-900 dark:text-emerald-100">
                        Mesajınız iletildi. En kısa sürede dönüş yapacağım.
                      </span>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <motion.div variants={itemVariants}>
                      <label htmlFor="name" className="mono-label mb-2 block text-muted-foreground">
                        Ad soyad *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full rounded-xl border border-border-subtle bg-background px-4 py-3 text-foreground transition-all duration-200 focus:border-accent-premium/40 focus:outline-none focus:ring-2 focus:ring-accent-premium/20 dark:focus:border-accent-premium-muted/40 dark:focus:ring-accent-premium-muted/20"
                        placeholder="Adınızı girin"
                      />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <label htmlFor="email" className="mono-label mb-2 block text-muted-foreground">
                        E-posta *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full rounded-xl border border-border-subtle bg-background px-4 py-3 text-foreground transition-all duration-200 focus:border-accent-premium/40 focus:outline-none focus:ring-2 focus:ring-accent-premium/20 dark:focus:border-accent-premium-muted/40 dark:focus:ring-accent-premium-muted/20"
                        placeholder="email@example.com"
                      />
                    </motion.div>
                  </div>

                  <motion.div variants={itemVariants}>
                    <label htmlFor="subject" className="mono-label mb-2 block text-muted-foreground">
                      Konu *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-xl border border-border-subtle bg-background px-4 py-3 text-foreground transition-all duration-200 focus:border-accent-premium/40 focus:outline-none focus:ring-2 focus:ring-accent-premium/20 dark:focus:border-accent-premium-muted/40 dark:focus:ring-accent-premium-muted/20"
                      placeholder="Hangi konuda konuşmak istiyorsunuz?"
                    />
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <label htmlFor="message" className="mono-label mb-2 block text-muted-foreground">
                      Mesajınız *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full resize-none rounded-xl border border-border-subtle bg-background px-4 py-3 text-foreground transition-all duration-200 focus:border-accent-premium/40 focus:outline-none focus:ring-2 focus:ring-accent-premium/20 dark:focus:border-accent-premium-muted/40 dark:focus:ring-accent-premium-muted/20"
                      placeholder="Projenizden bahsedin, sorularınızı sorun ya da sadece merhaba deyin!"
                    />
                  </motion.div>

                  <motion.div 
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="cursor-pointer"
                  >
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full cursor-pointer rounded-xl bg-primary px-8 py-3 text-base font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Gönderiliyor...</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <Heart size={20} />
                          <span>Mesajı Gönder</span>
                          <Send size={16} />
                        </div>
                      )}
                    </Button>
                  </motion.div>
                </form>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
} 
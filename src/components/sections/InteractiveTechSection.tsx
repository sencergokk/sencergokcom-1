'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Code, Smartphone, Globe, Database, Palette, Terminal } from 'lucide-react'
import { Card } from '@/components/ui/card'

const technologies = [
  {
    name: 'React & Next.js',
    category: 'Frontend',
    icon: Globe,
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    description: 'Modern web uygulamaları için güçlü framework',
    level: 95,
    projects: 15
  },
  {
    name: 'React Native',
    category: 'Mobile',
    icon: Smartphone,
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
    description: 'Cross-platform mobil uygulama geliştirme',
    level: 88,
    projects: 7
  },
  {
    name: 'Swift & SwiftUI',
    category: 'Mobile',
    icon: Code,
    color: 'text-orange-600 dark:text-orange-400',
    bgColor: 'bg-orange-100 dark:bg-orange-900/30',
    description: 'Native iOS uygulama geliştirme',
    level: 85,
    projects: 7
  },
  {
    name: 'TypeScript',
    category: 'Language',
    icon: Terminal,
    color: 'text-indigo-600 dark:text-indigo-400',
    bgColor: 'bg-indigo-100 dark:bg-indigo-900/30',
    description: 'Tip güvenli JavaScript geliştirme',
    level: 90,
    projects: 20
  },
  {
    name: 'Supabase',
    category: 'Backend',
    icon: Database,
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
    description: 'Modern backend ve veritabanı çözümleri',
    level: 85,
    projects: 8
  },
  {
    name: 'UI/UX Design',
    category: 'Design',
    icon: Palette,
    color: 'text-pink-600 dark:text-pink-400',
    bgColor: 'bg-pink-100 dark:bg-pink-900/30',
    description: 'Kullanıcı odaklı arayüz tasarımı',
    level: 92,
    projects: 25
  }
]

export default function InteractiveTechSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedTech, setSelectedTech] = useState<number | null>(null)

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
    <section ref={ref} className="py-20 bg-gray-50 dark:bg-gray-800 border-y border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants}>
            <div className="mono-label text-gray-500 dark:text-gray-400 mb-6">TEKNOLOJİ YETENEKLERİ</div>
          </motion.div>
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight"
          >
            Kullandığım Teknolojiler
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed"
          >
            Her bir teknoloji üzerinde detaylı bilgi almak için kartların üzerine gelin veya tıklayın.
          </motion.p>
        </motion.div>

        {/* Interactive Tech Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {technologies.map((tech, index) => {
            const Icon = tech.icon
            const isSelected = selectedTech === index
            
            return (
              <motion.div
                key={tech.name}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedTech(isSelected ? null : index)}
                className="cursor-pointer"
              >
                <Card className={`h-full p-6 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900 transition-all duration-300 ${
                  isSelected 
                    ? 'border-gray-300 dark:border-gray-700 shadow-lg' 
                    : 'hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-md'
                }`}>
                  <div className="space-y-4">
                    {/* Icon and Name */}
                    <div className="flex items-center justify-between">
                      <div className={`w-14 h-14 rounded-xl ${tech.bgColor} flex items-center justify-center`}>
                        <Icon className={`w-7 h-7 ${tech.color}`} />
                      </div>
                      <div className="text-right">
                        <div className="mono-label text-gray-500 dark:text-gray-400 text-xs mb-1">
                          {tech.category}
                        </div>
                        <div className="mono-number text-xs text-gray-400 dark:text-gray-500">
                          {tech.projects} proje
                        </div>
                      </div>
                    </div>

                    {/* Name */}
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {tech.name}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {tech.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500 dark:text-gray-400">Yeterlilik</span>
                        <span className="mono-number font-semibold text-gray-900 dark:text-white">
                          {tech.level}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: isInView ? `${tech.level}%` : 0 }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className={`h-full rounded-full ${
                            tech.color.includes('blue') ? 'bg-blue-600' :
                            tech.color.includes('purple') ? 'bg-purple-600' :
                            tech.color.includes('orange') ? 'bg-orange-600' :
                            tech.color.includes('indigo') ? 'bg-indigo-600' :
                            tech.color.includes('green') ? 'bg-green-600' :
                            'bg-pink-600'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Expandable Details */}
                    <motion.div
                      initial={false}
                      animate={{
                        height: isSelected ? 'auto' : 0,
                        opacity: isSelected ? 1 : 0
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 border-t border-gray-200 dark:border-gray-800 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-500 dark:text-gray-400">Proje Sayısı</span>
                          <span className="mono-number font-semibold text-gray-900 dark:text-white">
                            {tech.projects}+
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-500 dark:text-gray-400">Deneyim Seviyesi</span>
                          <span className="mono-number font-semibold text-gray-900 dark:text-white">
                            {tech.level >= 90 ? 'İleri' : tech.level >= 80 ? 'Orta-İleri' : 'Orta'}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Stats Summary */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center"
        >
          <Card className="p-8 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="mono-number text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {technologies.reduce((sum, tech) => sum + tech.projects, 0)}+
                </div>
                <div className="mono-label text-gray-500 dark:text-gray-400">TOPLAM PROJE</div>
              </div>
              <div>
                <div className="mono-number text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {technologies.length}
                </div>
                <div className="mono-label text-gray-500 dark:text-gray-400">TEKNOLOJİ</div>
              </div>
              <div>
                <div className="mono-number text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {Math.round(technologies.reduce((sum, tech) => sum + tech.level, 0) / technologies.length)}%
                </div>
                <div className="mono-label text-gray-500 dark:text-gray-400">ORTALAMA SEVİYE</div>
              </div>
              <div>
                <div className="mono-number text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  3+
                </div>
                <div className="mono-label text-gray-500 dark:text-gray-400">YIL DENEYİM</div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

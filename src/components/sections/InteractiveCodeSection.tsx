'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect, useCallback } from 'react'
import { Play, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Kısa ve basit kod örnekleri
const codeSnippets: Record<string, { code: string; description: string }> = {
  TypeScript: {
    code: `const greeting = (name: string): string => {
  return \`Merhaba, \${name}!\`;
};

console.log(greeting("Dünya"));
// Çıktı: Merhaba, Dünya!`,
    description: 'TypeScript ile tip güvenli fonksiyon'
  },
  Swift: {
    code: `func selamla(_ isim: String) -> String {
    return "Merhaba, \\(isim)!"
}

print(selamla("Dünya"))
// Çıktı: Merhaba, Dünya!`,
    description: 'Swift ile iOS fonksiyon'
  },
  'React Native': {
    code: `const App = () => {
  const [sayac, setSayac] = useState(0);
  
  return (
    <Button onPress={() => setSayac(sayac + 1)}>
      Tıklandı: {sayac}
    </Button>
  );
};`,
    description: 'React Native ile mobil component'
  },
  Python: {
    code: `def selamla(isim: str) -> str:
    return f"Merhaba, {isim}!"

print(selamla("Dünya"))
# Çıktı: Merhaba, Dünya!`,
    description: 'Python ile fonksiyon tanımlama'
  },
  JavaScript: {
    code: `const selamla = (isim) => {
  return \`Merhaba, \${isim}!\`;
};

console.log(selamla("Dünya"));
// Çıktı: Merhaba, Dünya!`,
    description: 'JavaScript arrow function'
  }
}

const languages = Object.keys(codeSnippets)

// Dil renklerini tanımla
const languageColors: Record<string, { text: string; bg: string; border: string }> = {
  TypeScript: { text: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30' },
  Swift: { text: 'text-orange-400', bg: 'bg-orange-500/20', border: 'border-orange-500/30' },
  'React Native': { text: 'text-purple-400', bg: 'bg-purple-500/20', border: 'border-purple-500/30' },
  Python: { text: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' },
  JavaScript: { text: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' }
}

export default function InteractiveCodeSection() {
  const ref = useRef<HTMLElement>(null)
  const [selectedLang, setSelectedLang] = useState('TypeScript')
  const [displayedCode, setDisplayedCode] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const typingRef = useRef<NodeJS.Timeout | null>(null)

  const currentSnippet = codeSnippets[selectedLang]
  const colors = languageColors[selectedLang]

  // Typing animasyonu
  const startTyping = useCallback(() => {
    if (typingRef.current) {
      clearInterval(typingRef.current)
    }

    setDisplayedCode('')
    setIsComplete(false)
    setIsTyping(true)

    const code = currentSnippet.code
    let index = 0

    typingRef.current = setInterval(() => {
      if (index < code.length) {
        setDisplayedCode(code.substring(0, index + 1))
        index++
      } else {
        if (typingRef.current) clearInterval(typingRef.current)
        setIsTyping(false)
        setIsComplete(true)
      }
    }, 25)
  }, [currentSnippet.code])

  // Dil değiştiğinde animasyonu başlat
  useEffect(() => {
    startTyping()
    return () => {
      if (typingRef.current) clearInterval(typingRef.current)
    }
  }, [selectedLang, startTyping])

  // Token-based syntax highlighting
  const highlightCode = (code: string, lang: string): string => {
    // Store tokens with their highlights
    const tokens: Array<{ start: number; end: number; className: string; text: string }> = []
    
    // Escape HTML first
    const escaped = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
    
    // Find strings (double quotes, single quotes, backticks)
    const stringRegex = /(["'`])(?:(?!\1)[^\\]|\\.)*\1/g
    let match
    while ((match = stringRegex.exec(escaped)) !== null) {
      tokens.push({
        start: match.index,
        end: match.index + match[0].length,
        className: 'text-green-400',
        text: match[0]
      })
    }
    
    // Find comments
    const commentRegex = lang === 'Python' ? /(#.*$)/gm : /(\/\/.*$)/gm
    while ((match = commentRegex.exec(escaped)) !== null) {
      tokens.push({
        start: match.index,
        end: match.index + match[0].length,
        className: 'text-gray-500 italic',
        text: match[0]
      })
    }
    
    // Keywords based on language
    let keywordRegex: RegExp
    if (lang === 'TypeScript' || lang === 'JavaScript' || lang === 'React Native') {
      keywordRegex = /\b(const|let|var|function|return|useState|import|export|from)\b/g
    } else if (lang === 'Swift') {
      keywordRegex = /\b(func|let|var|return|print|struct|class|String)\b/g
    } else {
      keywordRegex = /\b(def|return|print|import|from|class)\b/g
    }
    
    while ((match = keywordRegex.exec(escaped)) !== null) {
      // Only add if not overlapping with existing tokens
      const overlaps = tokens.some(t => 
        (match!.index >= t.start && match!.index < t.end) ||
        (match!.index + match![0].length > t.start && match!.index + match![0].length <= t.end)
      )
      if (!overlaps) {
        tokens.push({
          start: match.index,
          end: match.index + match[0].length,
          className: 'text-purple-400 font-medium',
          text: match[0]
        })
      }
    }
    
    // Types for TypeScript and Python
    let typeRegex: RegExp | null = null
    if (lang === 'TypeScript') {
      typeRegex = /:\s*(string|number|boolean|void)\b/g
    } else if (lang === 'Python') {
      typeRegex = /(?::\s*|-&gt;\s*)(str|int|bool|float)\b/g
    }
    
    if (typeRegex) {
      while ((match = typeRegex.exec(escaped)) !== null) {
        const typeMatch = match[1]
        const typeStart = match.index + match[0].indexOf(typeMatch)
        const typeEnd = typeStart + typeMatch.length
        
        const overlaps = tokens.some(t => 
          (typeStart >= t.start && typeStart < t.end) ||
          (typeEnd > t.start && typeEnd <= t.end)
        )
        if (!overlaps) {
          tokens.push({
            start: typeStart,
            end: typeEnd,
            className: 'text-cyan-400',
            text: typeMatch
          })
        }
      }
    }
    
    // Function names (word followed by parenthesis)
    const funcRegex = /\b(\w+)\s*\(/g
    while ((match = funcRegex.exec(escaped)) !== null) {
      const funcName = match[1]
      const funcStart = match.index
      const funcEnd = funcStart + funcName.length
      
      const overlaps = tokens.some(t => 
        (funcStart >= t.start && funcStart < t.end) ||
        (funcEnd > t.start && funcEnd <= t.end)
      )
      if (!overlaps) {
        tokens.push({
          start: funcStart,
          end: funcEnd,
          className: 'text-blue-300',
          text: funcName
        })
      }
    }
    
    // Sort tokens by start position (descending) to replace from end to start
    tokens.sort((a, b) => b.start - a.start)
    
    // Apply highlights
    let result = escaped
    for (const token of tokens) {
      const before = result.substring(0, token.start)
      const after = result.substring(token.end)
      result = before + `<span class="${token.className}">${token.text}</span>` + after
    }
    
    return result
  }

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[oklch(0.13_0.014_75)] py-24 text-white"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-200/35 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/4 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl"
        aria-hidden
      />
      <div className="container relative mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="mono-label mb-4 text-white/45">Kod deneyimi</div>
          <h2 className="font-display text-3xl font-normal tracking-tight text-white md:text-4xl lg:text-5xl mb-4">
            Kullandığım diller
          </h2>
          <p className="text-white/55 max-w-2xl mx-auto leading-relaxed">
            Bir dil seçin ve kod yazma sürecimi izleyin
          </p>
        </div>

        {/* Dil Seçimi */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {languages.map((lang) => {
            const langColors = languageColors[lang]
            const isSelected = selectedLang === lang
            return (
              <button
                key={lang}
                onClick={() => setSelectedLang(lang)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                  isSelected
                    ? `${langColors.bg} ${langColors.text} ${langColors.border} border-2`
                    : 'bg-gray-800 text-gray-400 border-2 border-transparent hover:bg-gray-700 hover:text-white'
                }`}
              >
                {lang}
              </button>
            )
          })}
        </div>

        {/* Kod Editörü */}
        <div className="max-w-2xl mx-auto">
          <div className={`rounded-xl overflow-hidden border-2 ${colors.border} bg-gray-900 shadow-2xl`}>
            {/* Editor Header */}
            <div className={`flex items-center justify-between px-4 py-3 ${colors.bg} border-b ${colors.border}`}>
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <span className="text-sm text-gray-400 font-mono">
                  main.{selectedLang === 'Python' ? 'py' : selectedLang === 'Swift' ? 'swift' : 'tsx'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <AnimatePresence mode="wait">
                  {isTyping ? (
                    <motion.span
                      key="typing"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-gray-500 flex items-center gap-1"
                    >
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></span>
                      Yazılıyor...
                    </motion.span>
                  ) : isComplete ? (
                    <motion.span
                      key="complete"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-xs text-green-400 flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      Tamamlandı
                    </motion.span>
                  ) : null}
                </AnimatePresence>
                <span className={`text-xs font-mono font-medium ${colors.text}`}>{selectedLang}</span>
              </div>
            </div>

            {/* Code Content */}
            <div className="p-6 bg-gray-950 min-h-[220px]">
              <pre className="font-mono text-sm leading-relaxed">
                <code
                  className="block text-gray-200"
                  dangerouslySetInnerHTML={{
                    __html: highlightCode(displayedCode, selectedLang) + 
                      (isTyping ? '<span class="inline-block w-0.5 h-4 bg-white ml-0.5 animate-pulse align-middle"></span>' : '')
                  }}
                />
              </pre>
            </div>

            {/* Editor Footer */}
            <div className={`px-4 py-3 ${colors.bg} border-t ${colors.border} flex items-center justify-between`}>
              <p className="text-sm text-gray-400">{currentSnippet.description}</p>
              <Button
                onClick={startTyping}
                disabled={isTyping}
                size="sm"
                variant="outline"
                className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white disabled:opacity-50"
              >
                <Play className="w-3 h-3 mr-1" />
                Tekrar
              </Button>
            </div>
          </div>

          {/* Alt Bilgi */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center text-gray-500 text-sm mt-6"
          >
            Bu teknolojilerle App Store&apos;da 7+ uygulama geliştirdim
          </motion.p>
        </div>
      </div>
    </section>
  )
}

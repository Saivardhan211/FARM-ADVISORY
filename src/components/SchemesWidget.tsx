'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SCHEMES = [
  {
    name: 'PM Kisan',
    icon: '🏛️',
    color: '#f5a623',
    benefit: '₹6,000/year',
    te: 'పిఎం కిసాన్ — సంవత్సరానికి ₹6,000 నేరుగా బ్యాంకు ఖాతాలో',
    hi: 'PM किसान — ₹6,000 सालाना सीधे बैंक में',
    en: 'PM Kisan — ₹6,000/year direct bank transfer for small farmers',
    link: 'https://pmkisan.gov.in',
  },
  {
    name: 'Rythu Bandhu',
    icon: '🌱',
    color: '#4caf50',
    benefit: '₹10,000/acre',
    te: 'రైతు బంధు — ఎకరాకు ₹10,000 పెట్టుబడి సహాయం (తెలంగాణ)',
    hi: 'रैतू बंधु — प्रति एकड़ ₹10,000 (तेलंगाना)',
    en: 'Rythu Bandhu — ₹10,000/acre investment support (Telangana)',
    link: 'https://rythubandhu.telangana.gov.in',
  },
  {
    name: 'PM Fasal Bima',
    icon: '🛡️',
    color: '#0288d1',
    benefit: 'Crop Insurance',
    te: 'పిఎం ఫసల్ బీమా — పంట నష్టంపై పూర్తి భీమా రక్షణ',
    hi: 'PM फसल बीमा — फसल हानि पर बीमा सुरक्षा',
    en: 'PM Fasal Bima Yojana — crop insurance against natural calamities',
    link: 'https://pmfby.gov.in',
  },
  {
    name: 'Kisan Credit Card',
    icon: '💳',
    color: '#ff8f00',
    benefit: 'Low Interest Loan',
    te: 'కిసాన్ క్రెడిట్ కార్డ్ — 4% వడ్డీతో రుణం',
    hi: 'किसान क्रेडिट कार्ड — 4% ब्याज पर कर्ज',
    en: 'Kisan Credit Card — crop loans at 4% interest rate',
    link: 'https://www.nabard.org',
  },
]

export default function SchemesWidget({ language }: { language: string }) {
  const [expanded, setExpanded] = useState<string | null>(null)

  const title: Record<string, string> = {
    te: 'ప్రభుత్వ పథకాలు', hi: 'सरकारी योजनाएं',
    kn: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು', ta: 'அரசு திட்டங்கள்', en: 'Government Schemes',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="farm-card rounded-2xl p-5"
    >
      <h3 className="font-display text-harvest text-sm tracking-wide mb-4">
        🏛️ {title[language] || title.en}
      </h3>
      <div className="space-y-2">
        {SCHEMES.map(s => (
          <div key={s.name}>
            <button
              onClick={() => setExpanded(expanded === s.name ? null : s.name)}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{s.icon}</span>
                <div className="text-left">
                  <div className="text-sm font-semibold text-grain">{s.name}</div>
                  <div className="text-xs font-bold" style={{ color: s.color }}>{s.benefit}</div>
                </div>
              </div>
              <span className="text-harvest/60 text-xs">{expanded === s.name ? '▲' : '▼'}</span>
            </button>

            <AnimatePresence>
              {expanded === s.name && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="px-3 pb-3 pt-1">
                    <p className="text-xs text-grain/70 leading-relaxed mb-2">
                      {(s as Record<string, string>)[language] || s.en}
                    </p>
                    <a
                      href={s.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold underline"
                      style={{ color: s.color }}
                    >
                      Apply Online →
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'

const PRICES = [
  { crop: 'Rice / వరి',    price: 2180, unit: '₹/q', change: +2.3,  icon: '🌾' },
  { crop: 'Cotton / పత్తి', price: 6850, unit: '₹/q', change: -1.1,  icon: '🌿' },
  { crop: 'Maize / మొక్క', price: 1940, unit: '₹/q', change: +3.7,  icon: '🌽' },
  { crop: 'Wheat / గోధుమ', price: 2275, unit: '₹/q', change: +0.5,  icon: '🌾' },
  { crop: 'Onion / ఉల్లి',  price:  890, unit: '₹/q', change: -4.2,  icon: '🧅' },
  { crop: 'Tomato / టమాట', price: 1200, unit: '₹/q', change: +8.1,  icon: '🍅' },
]

export default function MandiPricesWidget({ language }: { language: string }) {
  const title: Record<string, string> = {
    te: 'మండి ధరలు (ఈరోజు)', hi: 'मंडी भाव (आज)',
    kn: 'ಮಂಡಿ ದರಗಳು', ta: 'சந்தை விலை', en: "Today's Mandi Prices",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="farm-card rounded-2xl p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-harvest text-sm tracking-wide">
          📊 {title[language] || title.en}
        </h3>
        <span className="text-xs text-grain/30 bg-white/5 px-2 py-1 rounded-full">Demo</span>
      </div>
      <div className="space-y-2">
        {PRICES.map((p, i) => (
          <motion.div
            key={p.crop}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.06 }}
            className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
          >
            <div className="flex items-center gap-2">
              <span>{p.icon}</span>
              <span className="text-xs text-grain/70">{p.crop}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-grain">{p.price}</span>
              <span className="text-xs text-grain/40">{p.unit}</span>
              <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-full ${p.change >= 0 ? 'bg-leaf/15 text-sprout' : 'bg-ember/15 text-red-400'}`}>
                {p.change >= 0 ? '▲' : '▼'} {Math.abs(p.change)}%
              </span>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="text-xs text-grain/25 mt-3">
        * Demo prices. Connect Agmarknet API for live data.
      </p>
    </motion.div>
  )
}

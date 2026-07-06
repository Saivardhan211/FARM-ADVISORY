'use client'
import { motion } from 'framer-motion'

export default function HeroHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 text-center py-10 px-4"
    >
      {/* Top status badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="flex items-center justify-center gap-2 mb-5"
      >
        <div className="flex items-center gap-2 bg-leaf/15 border border-leaf/30 rounded-full px-4 py-1.5">
          <div className="relative w-2 h-2">
            <div className="w-2 h-2 rounded-full bg-sprout" />
            <div className="absolute inset-0 rounded-full bg-sprout pulse-ring" />
          </div>
          <span className="text-xs text-sprout font-semibold tracking-wider">AI POWERED • BHARAT VISTAR</span>
        </div>
      </motion.div>

      {/* Main title */}
      <div className="overflow-hidden mb-2">
        <motion.h1
          initial={{ y: 80 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl md:text-7xl text-harvest-gradient leading-none"
        >
          కిసాన్ మిత్ర
        </motion.h1>
      </div>
      <div className="overflow-hidden mb-4">
        <motion.h2
          initial={{ y: 60 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-2xl md:text-3xl text-grain/70 leading-none"
        >
          Kisan Mitra
        </motion.h2>
      </div>

      {/* Subtitle strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex items-center justify-center gap-3 flex-wrap mb-4"
      >
        {['తెలుగు','हिंदी','ಕನ್ನಡ','தமிழ்','English'].map((lang, i) => (
          <motion.span
            key={lang}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 + i * 0.07 }}
            className="text-xs font-semibold text-grain/50 bg-white/5 px-3 py-1 rounded-full border border-white/10"
          >
            {lang}
          </motion.span>
        ))}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-sm text-grain/40 max-w-md mx-auto leading-relaxed"
      >
        Your AI farming advisor — crop advice, government schemes,
        weather alerts & market prices in your language
      </motion.p>

      {/* Decorative divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="mt-8 h-px max-w-sm mx-auto"
        style={{ background: 'linear-gradient(90deg, transparent, #f5a623, transparent)' }}
      />
    </motion.header>
  )
}

'use client'
import dynamic from 'next/dynamic'
import { useState } from 'react'
import { motion } from 'framer-motion'
import HeroHeader from '@/components/HeroHeader'
import ChatInterface from '@/components/ChatInterface'
import WeatherWidget from '@/components/WeatherWidget'
import SchemesWidget from '@/components/SchemesWidget'
import SeasonalTipsWidget from '@/components/SeasonalTipsWidget'
import MandiPricesWidget from '@/components/MandiPricesWidget'
import CropDiseaseDetector from '@/components/CropDiseaseDetector'
import Link from 'next/link'

const AntigravityCanvas = dynamic(() => import('@/components/AntigravityCanvas'), { ssr: false })
const CustomCursor = dynamic(() => import('@/components/CustomCursor'), { ssr: false })

type Tab = 'chat' | 'disease' | 'weather' | 'schemes' | 'mandi'

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('chat')
  const [language, setLanguage] = useState('te')
  const [mainTab, setMainTab] = useState<'chat' | 'disease'>('chat')

  const tabs: { id: Tab; icon: string; label: string }[] = [
    { id: 'chat',    icon: '🌾', label: 'Kisan Mitra' },
    { id: 'disease', icon: '🔬', label: 'Disease Detect' },
    { id: 'weather', icon: '🌦️', label: 'Weather' },
    { id: 'schemes', icon: '🏛️', label: 'Schemes' },
    { id: 'mandi',   icon: '📊', label: 'Mandi' },
  ]

  return (
    <main className="relative min-h-screen">
      <AntigravityCanvas />
      <CustomCursor />

      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(ellipse at 20% 50%, rgba(45,125,50,0.08), transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(245,166,35,0.06), transparent 50%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 pb-10">
        {/* Top nav: Login/Signup links */}
        <div className="flex justify-end pt-4 gap-3">
          <Link href="/login"
            className="text-xs px-4 py-1.5 rounded-full border transition-all hover:bg-harvest/10"
            style={{ borderColor: 'rgba(245,166,35,0.3)', color: 'rgba(255,248,225,0.6)' }}>
            🔑 Login
          </Link>
          <Link href="/signup"
            className="text-xs px-4 py-1.5 rounded-full font-semibold transition-all"
            style={{ background: 'linear-gradient(135deg,#f5a623,#ffd700)', color: '#1a0f00' }}>
            🌱 Sign Up
          </Link>
        </div>

        <HeroHeader />

        <div className="grid lg:grid-cols-5 gap-6">
          {/* LEFT: Chat / Disease Detector switcher */}
          <div className="lg:col-span-3">
            {/* Tab switcher for Chat vs Disease */}
            <div className="flex gap-2 mb-4">
              {[
                { id: 'chat' as const, icon: '🌾', label: 'Kisan Mitra AI' },
                { id: 'disease' as const, icon: '🔬', label: 'Disease Detector' },
              ].map(t => (
                <motion.button
                  key={t.id}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setMainTab(t.id)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 flex items-center justify-center gap-2"
                  style={{
                    background: mainTab === t.id ? 'linear-gradient(135deg,rgba(245,166,35,0.2),rgba(255,215,0,0.1))' : 'rgba(255,255,255,0.03)',
                    borderColor: mainTab === t.id ? 'rgba(245,166,35,0.5)' : 'rgba(255,255,255,0.08)',
                    color: mainTab === t.id ? '#f5a623' : 'rgba(255,248,225,0.4)',
                  }}
                >
                  <span>{t.icon}</span>
                  <span>{t.label}</span>
                  {t.id === 'disease' && (
                    <span
                      className="text-xs px-1.5 py-0.5 rounded-full font-bold"
                      style={{ background: 'rgba(255,87,34,0.2)', color: '#ff5722', border: '1px solid rgba(255,87,34,0.3)' }}
                    >
                      NEW
                    </span>
                  )}
                </motion.button>
              ))}
            </div>

            {mainTab === 'chat' ? (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.7 }}
                className="farm-card rounded-2xl overflow-hidden scanlines"
                style={{ height: '680px', display: 'flex', flexDirection: 'column' }}
              >
                <div
                  className="flex-shrink-0 px-5 py-4 border-b border-harvest/10"
                  style={{ background: 'linear-gradient(135deg, rgba(61,31,0,0.9), rgba(45,125,50,0.15))' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-leaf/20 border border-leaf/40 flex items-center justify-center text-xl">🌾</div>
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-sprout border-2 border-soil" />
                    </div>
                    <div>
                      <div className="font-display text-harvest text-base leading-none">కిసాన్ మిత్ర</div>
                      <div className="text-xs text-sprout mt-0.5">● Online • AI Ready</div>
                    </div>
                    <div className="ml-auto flex items-center gap-1">
                      {['te','hi','en'].map(l => (
                        <button key={l} onClick={() => setLanguage(l)}
                          className={`text-xs px-2 py-1 rounded-full border transition-all ${language === l ? 'bg-harvest/20 border-harvest/60 text-harvest' : 'border-white/10 text-grain/40 hover:text-grain/70'}`}>
                          {l === 'te' ? 'తె' : l === 'hi' ? 'हि' : 'En'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex-1 min-h-0">
                  <ChatInterface />
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                style={{ maxHeight: '720px', overflowY: 'auto' }}
              >
                <CropDiseaseDetector language={language} />
              </motion.div>
            )}
          </div>

          {/* RIGHT: Widgets panel */}
          <div className="lg:col-span-2 space-y-5">
            {/* Mobile tab switcher */}
            <div className="lg:hidden flex gap-2 overflow-x-auto pb-1">
              {tabs.map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`flex-shrink-0 text-xs px-3 py-2 rounded-full border transition-all ${activeTab === tab.id ? 'bg-harvest/20 border-harvest/60 text-harvest' : 'border-white/10 text-grain/50'}`}>
                  {tab.icon} {tab.label}
                </button>
              ))}
            </div>

            {/* Desktop: all widgets */}
            <div className="hidden lg:block space-y-5">
              <WeatherWidget language={language} />
              <MandiPricesWidget language={language} />
              <SchemesWidget language={language} />
              <SeasonalTipsWidget language={language} />
            </div>

            {/* Mobile: active widget */}
            <div className="lg:hidden">
              {activeTab === 'weather'  && <WeatherWidget language={language} />}
              {activeTab === 'schemes'  && <SchemesWidget language={language} />}
              {activeTab === 'mandi'    && <MandiPricesWidget language={language} />}
              {activeTab === 'chat'     && <SeasonalTipsWidget language={language} />}
              {activeTab === 'disease'  && <CropDiseaseDetector language={language} />}
            </div>
          </div>
        </div>

        {/* Footer */}
        <motion.footer initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mt-10 text-center">
          <div className="h-px mb-6 mx-auto max-w-xs" style={{ background: 'linear-gradient(90deg,transparent,#f5a62350,transparent)' }} />
          <div className="flex items-center justify-center gap-6 flex-wrap mb-3">
            {[
              { icon: '🌾', label: '5 Languages' },
              { icon: '🤖', label: 'Claude AI' },
              { icon: '🔬', label: 'Disease AI' },
              { icon: '🌦️', label: 'Live Weather' },
              { icon: '🏛️', label: 'Gov Schemes' },
              { icon: '📊', label: 'Mandi Prices' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-1.5 text-xs text-grain/35">
                <span>{item.icon}</span><span>{item.label}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-grain/20">
            కిసాన్ మిత్ర • Kisan Mitra • किसान मित्र — Bharat Vistar AI Platform
          </p>
        </motion.footer>
      </div>
    </main>
  )
}

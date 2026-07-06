'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface WeatherData {
  city: string; temp: number; feels_like: number
  humidity: number; description: string
  icon: string; wind: number; advice: string
}

const CITIES = ['Hyderabad','Warangal','Karimnagar','Nalgonda','Nizamabad','Khammam','Adilabad']

export default function WeatherWidget({ language }: { language: string }) {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [city, setCity] = useState('Hyderabad')
  const [loading, setLoading] = useState(true)

  const labels: Record<string, Record<string, string>> = {
    te: { title: 'వాతావరణం', humidity: 'తేమ', wind: 'గాలి', feels: 'అనిపిస్తుంది' },
    hi: { title: 'मौसम',    humidity: 'नमी', wind: 'हवा', feels: 'महसूस' },
    kn: { title: 'ಹವಾಮಾನ',  humidity: 'ತೇವ', wind: 'ಗಾಳಿ', feels: 'ಅನ್ನಿಸುತ್ತದೆ' },
    ta: { title: 'வானிலை',  humidity: 'ஈரப்பதம்', wind: 'காற்று', feels: 'உணர்கிறது' },
    en: { title: 'Weather', humidity: 'Humidity', wind: 'Wind', feels: 'Feels like' },
  }
  const t = labels[language] || labels.en

  useEffect(() => {
    setLoading(true)
    fetch(`/api/weather?city=${city}`)
      .then(r => r.json())
      .then(d => { setWeather(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [city])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="farm-card rounded-2xl p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-harvest text-sm tracking-wide">{t.title}</h3>
        <select
          value={city}
          onChange={e => setCity(e.target.value)}
          className="bg-transparent border border-harvest/30 text-grain text-xs rounded-lg px-2 py-1 outline-none cursor-pointer"
        >
          {CITIES.map(c => <option key={c} value={c} className="bg-earth text-grain">{c}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 py-4">
          <div className="w-2 h-2 rounded-full bg-sprout animate-bounce" />
          <div className="w-2 h-2 rounded-full bg-sprout animate-bounce" style={{ animationDelay: '0.2s' }} />
          <div className="w-2 h-2 rounded-full bg-sprout animate-bounce" style={{ animationDelay: '0.4s' }} />
        </div>
      ) : weather ? (
        <>
          <div className="flex items-center gap-4 mb-4">
            <div className="text-5xl">
              {weather.icon.includes('01') ? '☀️' : weather.icon.includes('02') ? '⛅' : weather.icon.includes('09') || weather.icon.includes('10') ? '🌧️' : weather.icon.includes('11') ? '⛈️' : '🌤️'}
            </div>
            <div>
              <div className="font-display text-3xl text-white">{weather.temp}°C</div>
              <div className="text-xs text-grain/60 capitalize">{weather.description}</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-4">
            {[
              { label: t.humidity, value: `${weather.humidity}%`, icon: '💧' },
              { label: t.wind,     value: `${weather.wind}km/h`, icon: '💨' },
              { label: t.feels,    value: `${weather.feels_like}°`, icon: '🌡️' },
            ].map(item => (
              <div key={item.label} className="bg-white/5 rounded-xl p-2 text-center">
                <div className="text-lg">{item.icon}</div>
                <div className="text-xs font-bold text-harvest">{item.value}</div>
                <div className="text-xs text-grain/40">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="bg-leaf/10 border border-leaf/20 rounded-xl p-3">
            <p className="text-xs text-grain/80 leading-relaxed">{weather.advice}</p>
          </div>
        </>
      ) : null}
    </motion.div>
  )
}

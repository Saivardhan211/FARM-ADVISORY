'use client'
import { motion } from 'framer-motion'

const TIPS: Record<string, { icon: string; title: string; tip: string; color: string }[]> = {
  te: [
    { icon: '🌾', title: 'ఖరీఫ్ సీజన్', tip: 'జూన్-జులైలో వరి, పత్తి, మొక్కజొన్న నాటుకోండి', color: '#4caf50' },
    { icon: '🌻', title: 'రబీ సీజన్',   tip: 'అక్టోబర్-నవంబర్‌లో గోధుమ, జొన్న, సన్‌ఫ్లవర్ వేయండి', color: '#ffd700' },
    { icon: '💧', title: 'నీటిపారుదల', tip: 'తెల్లవారుజామున లేదా సాయంత్రం నీరు పెట్టండి', color: '#0288d1' },
    { icon: '🌿', title: 'సేంద్రీయ',    tip: 'వర్మీకంపోస్ట్ వాడుకతో నేల ఆరోగ్యం పెంచుకోండి', color: '#8bc34a' },
  ],
  hi: [
    { icon: '🌾', title: 'खरीफ सीजन', tip: 'जून-जुलाई में धान, कपास, मक्का बोएं', color: '#4caf50' },
    { icon: '🌻', title: 'रबी सीजन',  tip: 'अक्टूबर-नवंबर में गेहूं, सरसों बोएं', color: '#ffd700' },
    { icon: '💧', title: 'सिंचाई',     tip: 'सुबह जल्दी या शाम को सिंचाई करें', color: '#0288d1' },
    { icon: '🌿', title: 'जैविक',      tip: 'वर्मीकम्पोस्ट से मिट्टी की सेहत बढ़ाएं', color: '#8bc34a' },
  ],
  en: [
    { icon: '🌾', title: 'Kharif Season', tip: 'Sow rice, cotton, maize in June-July', color: '#4caf50' },
    { icon: '🌻', title: 'Rabi Season',   tip: 'Sow wheat, mustard in Oct-November', color: '#ffd700' },
    { icon: '💧', title: 'Irrigation',    tip: 'Water crops early morning or evening', color: '#0288d1' },
    { icon: '🌿', title: 'Organic',       tip: 'Use vermicompost to improve soil health', color: '#8bc34a' },
  ],
}

export default function SeasonalTipsWidget({ language }: { language: string }) {
  const tips = TIPS[language] || TIPS.en
  const title: Record<string, string> = {
    te: 'సీజనల్ చిట్కాలు', hi: 'मौसमी सुझाव',
    kn: 'ಋತುಮಾನ ಸಲಹೆಗಳು', ta: 'பருவகால குறிப்புகள்', en: 'Seasonal Tips',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="farm-card rounded-2xl p-5"
    >
      <h3 className="font-display text-harvest text-sm tracking-wide mb-4">
        🌱 {title[language] || title.en}
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {tips.map((tip, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + i * 0.07 }}
            className="bg-white/5 hover:bg-white/8 rounded-xl p-3 transition-all duration-200 cursor-default"
            whileHover={{ y: -2 }}
          >
            <div className="text-xl mb-1">{tip.icon}</div>
            <div className="text-xs font-bold mb-1" style={{ color: tip.color }}>{tip.title}</div>
            <div className="text-xs text-grain/55 leading-snug">{tip.tip}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

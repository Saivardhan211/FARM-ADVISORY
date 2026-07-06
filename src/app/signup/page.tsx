'use client'
import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface Particle {
  id: number; x: number; y: number; vx: number; vy: number
  size: number; emoji: string; opacity: number; rotation: number; rotationSpeed: number
}

const FARM_EMOJIS = ['🌾', '🌿', '🍃', '🌱', '🌻', '🍀', '🌽', '🥬', '🫛', '🌳', '🌵', '🍎', '🍅', '🌶️']

const STATES = ['Andhra Pradesh', 'Telangana', 'Maharashtra', 'Punjab', 'Haryana', 'Karnataka', 'Tamil Nadu', 'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'Bihar', 'West Bengal', 'Madhya Pradesh', 'Odisha', 'Other']
const CROPS = ['Rice', 'Wheat', 'Cotton', 'Sugarcane', 'Maize', 'Tomato', 'Chili', 'Turmeric', 'Groundnut', 'Soybean', 'Onion', 'Potato', 'Other']

export default function SignupPage() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name: '', mobile: '', state: '', crops: [] as string[], password: '', confirm: '' })
  const [loading, setLoading] = useState(false)
  const [particles, setParticles] = useState<Particle[]>([])
  const [mousePos, setMousePos] = useState({ x: -999, y: -999 })
  const animRef = useRef<number>(0)
  const pRef = useRef<Particle[]>([])

  useEffect(() => {
    const initial: Particle[] = Array.from({ length: 35 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: window.innerHeight + Math.random() * 200,
      vx: (Math.random() - 0.5) * 1,
      vy: -Math.random() * 2 - 0.3,
      size: 14 + Math.random() * 22,
      emoji: FARM_EMOJIS[Math.floor(Math.random() * FARM_EMOJIS.length)],
      opacity: 0.08 + Math.random() * 0.35,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 2.5,
    }))
    pRef.current = initial
    setParticles([...initial])

    const animate = () => {
      pRef.current = pRef.current.map(p => {
        let { x, y, vx, vy, rotation } = p
        vy -= 0.015
        vy = Math.max(vy, -3.5)
        x += vx; y += vy; rotation += p.rotationSpeed
        const dx = x - mousePos.x, dy = y - mousePos.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 140) {
          const f = (140 - dist) / 140
          vx += (dx / dist) * f * 0.6
          vy += (dy / dist) * f * 0.6
        }
        if (y < -80) { y = window.innerHeight + 40; x = Math.random() * window.innerWidth }
        if (x < -80) x = window.innerWidth + 40
        if (x > window.innerWidth + 80) x = -40
        return { ...p, x, y, vx, vy, rotation }
      })
      setParticles([...pRef.current])
      animRef.current = requestAnimationFrame(animate)
    }
    animate()
    return () => cancelAnimationFrame(animRef.current)
  }, [])

  useEffect(() => {
    const h = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', h)
    return () => window.removeEventListener('mousemove', h)
  }, [])

  const update = (key: string, val: string) => setForm(f => ({ ...f, [key]: val }))
  const toggleCrop = (c: string) => setForm(f => ({
    ...f,
    crops: f.crops.includes(c) ? f.crops.filter(x => x !== c) : [...f.crops, c]
  }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 3) { setStep(s => s + 1); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1800))
    setLoading(false)
    window.location.href = '/'
  }

  const inputStyle = {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(245,166,35,0.2)',
    color: '#fff8e1',
    fontFamily: 'Baloo 2, sans-serif',
  }

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center py-10" style={{ background: '#0a0600' }}>
      {/* Antigravity particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {particles.map(p => (
          <div key={p.id} className="absolute select-none"
            style={{ left: p.x, top: p.y, fontSize: p.size, opacity: p.opacity, transform: `rotate(${p.rotation}deg)`, filter: 'blur(0.4px)' }}>
            {p.emoji}
          </div>
        ))}
      </div>

      {/* Ambient */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full"
          style={{ background: 'radial-gradient(ellipse at 30% 70%, rgba(45,125,50,0.1) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(245,166,35,0.07) 0%, transparent 60%)' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-lg mx-4"
      >
        <div className="rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(61,31,0,0.88), rgba(26,15,0,0.96))',
            border: '1px solid rgba(245,166,35,0.22)',
            backdropFilter: 'blur(24px)',
            boxShadow: '0 40px 80px rgba(0,0,0,0.7), 0 0 60px rgba(45,125,50,0.06)',
          }}
        >
          <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #4caf50, #f5a623, #ffd700, #4caf50)' }} />

          <div className="p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <motion.div
                animate={{ y: [-3, 3, -3], rotate: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="text-5xl mb-3"
              >
                🌱
              </motion.div>
              <h1 className="text-2xl font-bold mb-1"
                style={{ background: 'linear-gradient(135deg, #4caf50, #f5a623)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontFamily: 'Yatra One, serif' }}>
                Join Kisan Mitra
              </h1>
              <p className="text-xs" style={{ color: 'rgba(255,248,225,0.4)' }}>Create your free farmer account</p>
            </div>

            {/* Step Progress */}
            <div className="flex items-center gap-2 mb-8">
              {[1, 2, 3].map(s => (
                <div key={s} className="flex items-center gap-2 flex-1">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all duration-300"
                    style={{
                      background: step >= s ? 'linear-gradient(135deg, #f5a623, #ffd700)' : 'rgba(255,255,255,0.08)',
                      color: step >= s ? '#1a0f00' : 'rgba(255,248,225,0.3)',
                    }}
                  >
                    {step > s ? '✓' : s}
                  </div>
                  {s < 3 && (
                    <div className="flex-1 h-0.5 rounded-full transition-all duration-500"
                      style={{ background: step > s ? 'linear-gradient(90deg, #f5a623, #ffd700)' : 'rgba(255,255,255,0.08)' }} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs mb-6" style={{ color: 'rgba(255,248,225,0.35)', marginTop: '-20px' }}>
              <span>Personal</span><span>Farm Info</span><span>Security</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Step 1 — Personal Info */}
              {step === 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                  <div>
                    <label className="block text-xs mb-2" style={{ color: 'rgba(255,248,225,0.5)' }}>👨‍🌾 Full Name</label>
                    <input value={form.name} onChange={e => update('name', e.target.value)}
                      placeholder="Your full name" required
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'rgba(245,166,35,0.6)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(245,166,35,0.2)'}
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-2" style={{ color: 'rgba(255,248,225,0.5)' }}>📱 Mobile Number</label>
                    <input value={form.mobile} onChange={e => update('mobile', e.target.value)}
                      placeholder="+91 XXXXX XXXXX" required type="tel"
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'rgba(245,166,35,0.6)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(245,166,35,0.2)'}
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-2" style={{ color: 'rgba(255,248,225,0.5)' }}>🗺️ State</label>
                    <select value={form.state} onChange={e => update('state', e.target.value)} required
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={{ ...inputStyle, cursor: 'pointer' }}
                      onFocus={e => e.target.style.borderColor = 'rgba(245,166,35,0.6)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(245,166,35,0.2)'}
                    >
                      <option value="" style={{ background: '#1a0f00' }}>Select your state</option>
                      {STATES.map(s => <option key={s} value={s} style={{ background: '#1a0f00' }}>{s}</option>)}
                    </select>
                  </div>
                </motion.div>
              )}

              {/* Step 2 — Farm Info */}
              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                  <div>
                    <label className="block text-xs mb-3" style={{ color: 'rgba(255,248,225,0.5)' }}>🌾 Main Crops (select all that apply)</label>
                    <div className="flex flex-wrap gap-2">
                      {CROPS.map(c => (
                        <motion.button
                          key={c} type="button" whileTap={{ scale: 0.95 }}
                          onClick={() => toggleCrop(c)}
                          className="px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200"
                          style={{
                            background: form.crops.includes(c) ? 'linear-gradient(135deg, rgba(76,175,80,0.3), rgba(45,125,50,0.4))' : 'rgba(255,255,255,0.05)',
                            border: form.crops.includes(c) ? '1px solid rgba(76,175,80,0.5)' : '1px solid rgba(245,166,35,0.15)',
                            color: form.crops.includes(c) ? '#4caf50' : 'rgba(255,248,225,0.5)',
                          }}
                        >
                          {form.crops.includes(c) ? '✓ ' : ''}{c}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                  <div
                    className="p-4 rounded-xl"
                    style={{ background: 'rgba(76,175,80,0.08)', border: '1px solid rgba(76,175,80,0.15)' }}
                  >
                    <p className="text-xs" style={{ color: 'rgba(255,248,225,0.5)' }}>
                      🤖 Based on your crops, our AI will give <strong style={{ color: '#4caf50' }}>personalized disease alerts</strong>, weather forecasts, and mandi prices!
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Step 3 — Security */}
              {step === 3 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                  <div>
                    <label className="block text-xs mb-2" style={{ color: 'rgba(255,248,225,0.5)' }}>🔒 Create Password</label>
                    <input value={form.password} onChange={e => update('password', e.target.value)}
                      type="password" placeholder="Min 8 characters" required minLength={8}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'rgba(245,166,35,0.6)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(245,166,35,0.2)'}
                    />
                    {form.password && (
                      <div className="mt-2 flex gap-1">
                        {['bg-ember', form.password.length >= 6 ? 'bg-harvest' : 'bg-white/10', form.password.length >= 8 && /[A-Z]/.test(form.password) ? 'bg-sprout' : 'bg-white/10'].map((c, i) => (
                          <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${c}`} />
                        ))}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs mb-2" style={{ color: 'rgba(255,248,225,0.5)' }}>🔒 Confirm Password</label>
                    <input value={form.confirm} onChange={e => update('confirm', e.target.value)}
                      type="password" placeholder="Repeat password" required
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={{
                        ...inputStyle,
                        borderColor: form.confirm && form.confirm !== form.password ? 'rgba(255,87,34,0.5)' : 'rgba(245,166,35,0.2)',
                      }}
                      onFocus={e => e.target.style.borderColor = 'rgba(245,166,35,0.6)'}
                      onBlur={e => e.target.style.borderColor = form.confirm && form.confirm !== form.password ? 'rgba(255,87,34,0.5)' : 'rgba(245,166,35,0.2)'}
                    />
                    {form.confirm && form.confirm !== form.password && (
                      <p className="text-xs mt-1" style={{ color: '#ff5722' }}>Passwords don't match</p>
                    )}
                  </div>
                  {/* Summary */}
                  <div className="p-4 rounded-xl space-y-2" style={{ background: 'rgba(245,166,35,0.06)', border: '1px solid rgba(245,166,35,0.15)' }}>
                    <p className="text-xs font-semibold" style={{ color: '#f5a623' }}>📋 Account Summary</p>
                    <p className="text-xs" style={{ color: 'rgba(255,248,225,0.6)' }}>👨‍🌾 {form.name} • 📱 {form.mobile}</p>
                    <p className="text-xs" style={{ color: 'rgba(255,248,225,0.6)' }}>🗺️ {form.state} • 🌾 {form.crops.join(', ') || 'No crops selected'}</p>
                  </div>
                </motion.div>
              )}

              {/* CTA Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading || (step === 3 && form.password !== form.confirm)}
                className="w-full py-3.5 rounded-xl font-bold text-base mt-2 relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #4caf50, #f5a623)',
                  color: '#1a0f00',
                  opacity: loading || (step === 3 && form.password !== form.confirm) ? 0.5 : 1,
                  cursor: loading || (step === 3 && form.password !== form.confirm) ? 'not-allowed' : 'pointer',
                }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>🌱</motion.span>
                    Creating your farm account...
                  </span>
                ) : step < 3 ? (
                  `Continue → Step ${step + 1}`
                ) : (
                  '🚀 Create My Farm Account'
                )}
                {!loading && (
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                    style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)', width: '50%' }}
                  />
                )}
              </motion.button>

              {step > 1 && (
                <button type="button" onClick={() => setStep(s => s - 1)}
                  className="w-full text-xs py-2 transition-colors"
                  style={{ color: 'rgba(255,248,225,0.3)' }}
                >
                  ← Go back
                </button>
              )}
            </form>

            <p className="text-center mt-5 text-sm" style={{ color: 'rgba(255,248,225,0.4)' }}>
              Already a farmer?{' '}
              <Link href="/login" className="font-semibold" style={{ color: '#f5a623' }}>Login here →</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

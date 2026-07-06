'use client'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

interface Particle {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  size: number
  emoji: string
  opacity: number
  rotation: number
  rotationSpeed: number
}

const FARM_EMOJIS = ['🌾', '🌿', '🍃', '🌱', '🌻', '🍀', '🌾', '🌽', '🥬', '🫛', '🌳']

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [particles, setParticles] = useState<Particle[]>([])
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animFrameRef = useRef<number>(0)
  const particlesRef = useRef<Particle[]>([])

  useEffect(() => {
    // Initialize antigravity particles
    const initial: Particle[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.8,
      vy: -Math.random() * 1.5 - 0.5,
      size: 16 + Math.random() * 20,
      emoji: FARM_EMOJIS[Math.floor(Math.random() * FARM_EMOJIS.length)],
      opacity: 0.1 + Math.random() * 0.4,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 2,
    }))
    particlesRef.current = initial
    setParticles([...initial])

    const animate = () => {
      particlesRef.current = particlesRef.current.map(p => {
        let { x, y, vx, vy, rotation } = p

        // Antigravity — float upward
        vy -= 0.02
        vy = Math.max(vy, -3)

        x += vx
        y += vy
        rotation += p.rotationSpeed

        // Mouse repulsion
        const dx = x - mousePos.x
        const dy = y - mousePos.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 120) {
          const force = (120 - dist) / 120
          vx += (dx / dist) * force * 0.5
          vy += (dy / dist) * force * 0.5
        }

        // Wrap around
        if (y < -60) { y = window.innerHeight + 30; x = Math.random() * window.innerWidth }
        if (x < -60) x = window.innerWidth + 30
        if (x > window.innerWidth + 60) x = -30

        return { ...p, x, y, vx, vy, rotation }
      })
      setParticles([...particlesRef.current])
      animFrameRef.current = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(animFrameRef.current)
  }, [])

  useEffect(() => {
    const handler = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center" style={{ background: '#0d0800' }}>
      {/* Antigravity Particle Layer */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {particles.map(p => (
          <div
            key={p.id}
            className="absolute select-none"
            style={{
              left: p.x,
              top: p.y,
              fontSize: p.size,
              opacity: p.opacity,
              transform: `rotate(${p.rotation}deg)`,
              transition: 'none',
              filter: 'blur(0.5px)',
            }}
          >
            {p.emoji}
          </div>
        ))}
      </div>

      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(45,125,50,0.12) 0%, transparent 70%)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 70%)' }} />
      </div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        <div
          className="rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(61,31,0,0.85), rgba(26,15,0,0.95))',
            border: '1px solid rgba(245,166,35,0.25)',
            backdropFilter: 'blur(24px)',
            boxShadow: '0 40px 80px rgba(0,0,0,0.6), 0 0 40px rgba(245,166,35,0.06), inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          {/* Top accent bar */}
          <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #2d7d32, #f5a623, #ffd700, #2d7d32)' }} />

          <div className="p-8">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-center mb-8"
            >
              <div className="relative inline-block">
                <motion.div
                  animate={{ y: [-4, 4, -4] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-6xl mb-3"
                >
                  🌾
                </motion.div>
                <div
                  className="absolute inset-0 rounded-full blur-xl opacity-30"
                  style={{ background: 'radial-gradient(#f5a623, transparent)' }}
                />
              </div>
              <h1
                className="text-2xl font-bold"
                style={{
                  background: 'linear-gradient(135deg, #f5a623, #ffd700)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontFamily: 'Yatra One, serif',
                }}
              >
                కిసాన్ మిత్ర
              </h1>
              <p className="text-xs mt-1" style={{ color: 'rgba(255,248,225,0.4)' }}>
                Kisan Mitra • AI Farm Advisory
              </p>
            </motion.div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs mb-2" style={{ color: 'rgba(255,248,225,0.5)' }}>
                  📧 Email / Mobile
                </label>
                <input
                  type="text"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="farmer@example.com or +91..."
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(245,166,35,0.2)',
                    color: '#fff8e1',
                    fontFamily: 'Baloo 2, sans-serif',
                  }}
                  onFocus={e => e.target.style.borderColor = 'rgba(245,166,35,0.6)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(245,166,35,0.2)'}
                  required
                />
              </div>

              <div>
                <label className="block text-xs mb-2" style={{ color: 'rgba(255,248,225,0.5)' }}>
                  🔒 Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 pr-12"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(245,166,35,0.2)',
                      color: '#fff8e1',
                      fontFamily: 'Baloo 2, sans-serif',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(245,166,35,0.6)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(245,166,35,0.2)'}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-lg opacity-50 hover:opacity-80 transition-opacity"
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
                <div className="flex justify-end mt-1">
                  <button type="button" className="text-xs transition-colors" style={{ color: 'rgba(245,166,35,0.6)' }}>
                    Forgot password?
                  </button>
                </div>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                className="w-full py-3.5 rounded-xl font-bold text-base relative overflow-hidden"
                style={{
                  background: loading ? 'rgba(245,166,35,0.4)' : 'linear-gradient(135deg, #f5a623, #ffd700)',
                  color: '#1a0f00',
                  cursor: loading ? 'not-allowed' : 'pointer',
                }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>🌾</motion.span>
                    Signing in...
                  </span>
                ) : (
                  '🚀 Login to Farm Advisory'
                )}
                {/* Shimmer effect */}
                {!loading && (
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
                    style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)', width: '50%' }}
                  />
                )}
              </motion.button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px" style={{ background: 'rgba(245,166,35,0.15)' }} />
              <span className="text-xs" style={{ color: 'rgba(255,248,225,0.3)' }}>or</span>
              <div className="flex-1 h-px" style={{ background: 'rgba(245,166,35,0.15)' }} />
            </div>

            {/* Social / Quick Login */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: '📱', label: 'Mobile OTP' },
                { icon: '🏛️', label: 'Kisan Portal' },
              ].map((btn, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all duration-200"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(245,166,35,0.15)',
                    color: 'rgba(255,248,225,0.7)',
                  }}
                >
                  {btn.icon} {btn.label}
                </motion.button>
              ))}
            </div>

            {/* Sign up link */}
            <p className="text-center mt-6 text-sm" style={{ color: 'rgba(255,248,225,0.4)' }}>
              New farmer?{' '}
              <Link href="/signup" className="font-semibold transition-colors" style={{ color: '#f5a623' }}>
                Create Account →
              </Link>
            </p>
          </div>
        </div>

        {/* Feature badges */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-center gap-4 mt-5 flex-wrap"
        >
          {['🔬 Disease Detection', '🌦️ Live Weather', '📊 Mandi Prices', '🏛️ Gov Schemes'].map((f, i) => (
            <span key={i} className="text-xs" style={{ color: 'rgba(255,248,225,0.25)' }}>{f}</span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}

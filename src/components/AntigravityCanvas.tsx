'use client'
import { useEffect, useRef } from 'react'

interface Particle {
  x: number; y: number
  vx: number; vy: number
  size: number; alpha: number
  life: number; maxLife: number
  type: 'seed' | 'leaf' | 'drop' | 'spore' | 'dust'
  color: string; rotation: number; rotSpeed: number
}

export default function AntigravityCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: -1000, y: -1000 })
  const particles = useRef<Particle[]>([])
  const raf = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', e => { mouse.current = { x: e.clientX, y: e.clientY } })

    const colors = ['#4caf50','#f5a623','#ffd700','#8bc34a','#ff8f00','#a5d6a7','#fff8e1']
    const types: Particle['type'][] = ['seed','leaf','drop','spore','dust']

    const spawn = (): Particle => {
      const canvas = canvasRef.current!
      return {
        x: Math.random() * canvas.width,
        y: canvas.height + 10,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -(Math.random() * 0.8 + 0.3),
        size: Math.random() * 5 + 2,
        alpha: Math.random() * 0.6 + 0.2,
        life: 0,
        maxLife: Math.random() * 500 + 300,
        type: types[Math.floor(Math.random() * types.length)],
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.04,
      }
    }

    for (let i = 0; i < 150; i++) {
      const p = spawn()
      p.y = Math.random() * (canvasRef.current?.height ?? 800)
      p.life = Math.random() * p.maxLife
      particles.current.push(p)
    }

    const drawSeed = (ctx: CanvasRenderingContext2D, p: Particle) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rotation)
      ctx.fillStyle = p.color
      ctx.shadowBlur = 8; ctx.shadowColor = p.color
      ctx.beginPath()
      ctx.ellipse(0, 0, p.size * 0.6, p.size * 1.2, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    const drawLeaf = (ctx: CanvasRenderingContext2D, p: Particle) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rotation)
      ctx.fillStyle = p.color
      ctx.shadowBlur = 6; ctx.shadowColor = p.color
      ctx.beginPath()
      ctx.moveTo(0, -p.size)
      ctx.bezierCurveTo(p.size, -p.size * 0.5, p.size, p.size * 0.5, 0, p.size)
      ctx.bezierCurveTo(-p.size, p.size * 0.5, -p.size, -p.size * 0.5, 0, -p.size)
      ctx.fill()
      ctx.restore()
    }

    const drawDrop = (ctx: CanvasRenderingContext2D, p: Particle) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rotation)
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 1.5)
      g.addColorStop(0, p.color)
      g.addColorStop(1, 'transparent')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(0, 0, p.size * 1.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    const drawSpore = (ctx: CanvasRenderingContext2D, p: Particle) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.fillStyle = p.color
      ctx.shadowBlur = 12; ctx.shadowColor = p.color
      ctx.beginPath()
      ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2)
      ctx.fill()
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + p.rotation
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(Math.cos(a) * p.size * 1.8, Math.sin(a) * p.size * 1.8)
        ctx.strokeStyle = p.color; ctx.lineWidth = 0.5; ctx.stroke()
      }
      ctx.restore()
    }

    let frame = 0

    const draw = () => {
      const canvas = canvasRef.current!
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      frame++

      if (frame % 5 === 0) particles.current.push(spawn())
      particles.current = particles.current.filter(p => p.life < p.maxLife)

      particles.current.forEach(p => {
        p.life++
        p.rotation += p.rotSpeed
        p.vy -= 0.003 // antigravity
        p.vx += (Math.random() - 0.5) * 0.02
        p.vx *= 0.99; p.vy *= 0.998

        // mouse repulsion
        const dx = p.x - mouse.current.x
        const dy = p.y - mouse.current.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 100) {
          const f = (100 - dist) / 100
          p.vx += (dx / dist) * f * 0.6
          p.vy += (dy / dist) * f * 0.6
        }

        p.x += p.vx; p.y += p.vy
        if (p.x < -20) p.x = canvas.width + 20
        if (p.x > canvas.width + 20) p.x = -20
        if (p.y < -20) p.y = canvas.height + 20

        const lr = p.life / p.maxLife
        const fade = lr < 0.1 ? lr * 10 : lr > 0.8 ? (1 - lr) * 5 : 1
        ctx.globalAlpha = Math.min(1, fade * p.alpha)

        if (p.type === 'seed') drawSeed(ctx, p)
        else if (p.type === 'leaf') drawLeaf(ctx, p)
        else if (p.type === 'drop') drawDrop(ctx, p)
        else if (p.type === 'spore') drawSpore(ctx, p)
        else {
          ctx.fillStyle = p.color
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size * 0.4, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.globalAlpha = 1
      })

      // connect nearby particles
      const pts = particles.current
      for (let i = 0; i < pts.length; i += 2) {
        for (let j = i + 1; j < pts.length; j += 2) {
          const dx = pts[i].x - pts[j].x
          const dy = pts[i].y - pts[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 70) {
            ctx.globalAlpha = (1 - d / 70) * 0.06
            ctx.strokeStyle = '#4caf50'
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }
      }

      raf.current = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.7 }}
    />
  )
}

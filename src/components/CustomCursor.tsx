'use client'
import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const trail = trailRef.current
    if (!dot || !trail) return

    let mx = 0, my = 0, tx = 0, ty = 0

    const move = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY
      dot.style.left = mx - 7 + 'px'
      dot.style.top  = my - 7 + 'px'
    }

    const tick = () => {
      tx += (mx - tx) * 0.12
      ty += (my - ty) * 0.12
      trail.style.left = tx - 18 + 'px'
      trail.style.top  = ty - 18 + 'px'
      requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', move)
    tick()
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      <div ref={dotRef}   className="farm-cursor" />
      <div ref={trailRef} className="farm-cursor-trail" />
    </>
  )
}

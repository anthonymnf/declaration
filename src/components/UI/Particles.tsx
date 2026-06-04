import { useEffect, useRef } from 'react'

const EMOJIS = ['❤', '✦', '♥', '·', '✿']
const COLORS = ['#e8b4b8', '#c9a96e', 'rgba(249,238,239,0.6)']

interface Particle {
  id: number
  emoji: string
  color: string
  left: number
  delay: number
}

let counter = 0

export function FloatingParticles({ active }: { active: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!active) return

    const interval = setInterval(() => {
      if (Math.random() > 0.35) return
      const el = document.createElement('span')
      el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)]
      el.style.cssText = `
        position: absolute;
        left: ${Math.random() * 100}%;
        bottom: 0;
        font-size: 13px;
        color: ${COLORS[Math.floor(Math.random() * COLORS.length)]};
        opacity: 0;
        pointer-events: none;
        animation: floatUp 4s ease-in forwards;
      `
      containerRef.current?.appendChild(el)
      setTimeout(() => el.remove(), 4300)
    }, 700)

    return () => clearInterval(interval)
  }, [active])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{ contain: 'strict' }}
    />
  )
}

export function BurstParticles({ trigger }: { trigger: number }) {
  const BURST_EMOJIS = ['❤️', '💕', '✨', '🌸', '💖']

  useEffect(() => {
    if (trigger === 0) return
    const container = document.getElementById('burst-container')
    if (!container) return

    for (let i = 0; i < 18; i++) {
      setTimeout(() => {
        const el = document.createElement('span')
        el.textContent = BURST_EMOJIS[Math.floor(Math.random() * BURST_EMOJIS.length)]
        el.style.cssText = `
          position: fixed;
          left: ${Math.random() * 100}%;
          bottom: 0;
          font-size: ${12 + Math.random() * 10}px;
          pointer-events: none;
          z-index: 999;
          opacity: 0;
          animation: floatUp 4s ease-in forwards;
          animation-delay: ${Math.random() * 0.4}s;
        `
        container.appendChild(el)
        setTimeout(() => el.remove(), 4600)
      }, i * 60)
    }
  }, [trigger])

  return <div id="burst-container" className="fixed inset-0 pointer-events-none z-50 overflow-hidden" />
}

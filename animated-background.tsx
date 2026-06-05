'use client'

import { useEffect, useRef } from 'react'

const MATH_SYMBOLS = ['x²', '√', '∫', 'π', '∑', '±', '÷', '=', '∞', 'Δ', 'θ', '∂', '%', '+', '×']

interface FloatingSymbol {
  id: number
  symbol: string
  x: number
  y: number
  size: number
  opacity: number
  speed: number
  sway: number
  swaySpeed: number
  swayOffset: number
}

interface FloatingOrb {
  id: number
  x: number
  y: number
  size: number
  color: string
  vx: number
  vy: number
  opacity: number
}

interface Star {
  id: number
  x: number
  y: number
  size: number
  opacity: number
  twinkleSpeed: number
  twinkleOffset: number
}

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const symbolsRef = useRef<FloatingSymbol[]>([])
  const orbsRef = useRef<FloatingOrb[]>([])
  const starsRef = useRef<Star[]>([])
  const animationRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Initialize floating math symbols (25-30)
    const symbolCount = 25 + Math.floor(Math.random() * 6)
    symbolsRef.current = Array.from({ length: symbolCount }, (_, i) => ({
      id: i,
      symbol: MATH_SYMBOLS[Math.floor(Math.random() * MATH_SYMBOLS.length)],
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 14 + Math.random() * 34,
      opacity: 0.04 + Math.random() * 0.06,
      speed: 0.2 + Math.random() * 0.4,
      sway: 20 + Math.random() * 30,
      swaySpeed: 0.001 + Math.random() * 0.002,
      swayOffset: Math.random() * Math.PI * 2,
    }))

    // Initialize floating orbs (4-6)
    const orbColors = ['#7C3AED', '#A855F7', '#6D28D9', '#4C1D95', '#8B5CF6', '#581C87']
    const orbCount = 4 + Math.floor(Math.random() * 3)
    orbsRef.current = Array.from({ length: orbCount }, (_, i) => ({
      id: i,
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 200 + Math.random() * 200,
      color: orbColors[i % orbColors.length],
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      opacity: 0.25 + Math.random() * 0.15,
    }))

    // Initialize stars (40-60)
    const starCount = 40 + Math.floor(Math.random() * 21)
    starsRef.current = Array.from({ length: starCount }, (_, i) => ({
      id: i,
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 1 + Math.random() * 2,
      opacity: 0.3 + Math.random() * 0.5,
      twinkleSpeed: 0.002 + Math.random() * 0.003,
      twinkleOffset: Math.random() * Math.PI * 2,
    }))

    let time = 0

    const animate = () => {
      time += 1
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Layer 3: Draw floating orbs with blur effect
      orbsRef.current.forEach((orb) => {
        // Update position with soft bouncing
        orb.x += orb.vx
        orb.y += orb.vy

        // Soft bounce off edges
        if (orb.x < -orb.size / 2 || orb.x > canvas.width + orb.size / 2) {
          orb.vx *= -1
        }
        if (orb.y < -orb.size / 2 || orb.y > canvas.height + orb.size / 2) {
          orb.vy *= -1
        }

        // Draw blurred orb
        const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.size)
        gradient.addColorStop(0, `${orb.color}${Math.floor(orb.opacity * 255).toString(16).padStart(2, '0')}`)
        gradient.addColorStop(0.5, `${orb.color}${Math.floor(orb.opacity * 0.5 * 255).toString(16).padStart(2, '0')}`)
        gradient.addColorStop(1, 'transparent')
        
        ctx.beginPath()
        ctx.arc(orb.x, orb.y, orb.size, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()
      })

      // Layer 4: Draw twinkling stars
      starsRef.current.forEach((star) => {
        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.5 + 0.5
        const currentOpacity = star.opacity * (0.3 + twinkle * 0.7)
        
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`
        ctx.fill()
      })

      // Layer 2: Draw floating math symbols
      ctx.textBaseline = 'middle'
      ctx.textAlign = 'center'
      
      symbolsRef.current.forEach((symbol) => {
        // Update position
        symbol.y -= symbol.speed
        const swayX = Math.sin(time * symbol.swaySpeed + symbol.swayOffset) * symbol.sway
        
        // Reset if off screen
        if (symbol.y < -50) {
          symbol.y = canvas.height + 50
          symbol.x = Math.random() * canvas.width
        }

        ctx.font = `${symbol.size}px "Geist", sans-serif`
        ctx.fillStyle = `rgba(200, 180, 255, ${symbol.opacity})`
        ctx.fillText(symbol.symbol, symbol.x + swayX, symbol.y)
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationRef.current)
    }
  }, [])

  return (
    <>
      {/* Layer 1: Animated gradient base */}
      <div className="fixed inset-0 z-0 pointer-events-none animated-gradient" />
      
      {/* Layers 2-4: Canvas for symbols, orbs, and stars */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-0 pointer-events-none"
        style={{ mixBlendMode: 'screen' }}
      />
    </>
  )
}

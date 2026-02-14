"use client"

import { useEffect, useRef, useCallback } from "react"

interface Particle {
  x: number
  y: number
  size: number
  life: number
  maxLife: number
  vx: number
  vy: number
  rotation: number
  rotationSpeed: number
  opacity: number
}

export function PixieDustCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particles = useRef<Particle[]>([])
  const mousePos = useRef({ x: 0, y: 0 })
  const animationRef = useRef<number>(0)
  const lastEmit = useRef(0)

  const createParticle = useCallback((x: number, y: number) => {
    return {
      x,
      y,
      size: Math.random() * 6 + 2,
      life: 0,
      maxLife: Math.random() * 40 + 20,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2 - 1,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.2,
      opacity: 1,
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        mousePos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("touchmove", handleTouchMove, { passive: true })

    const drawStar = (x: number, y: number, size: number, rotation: number, opacity: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.globalAlpha = opacity
      ctx.beginPath()

      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2
        ctx.moveTo(0, 0)
        ctx.lineTo(Math.cos(angle) * size, Math.sin(angle) * size)
      }

      ctx.strokeStyle = "#ffd700"
      ctx.lineWidth = 1
      ctx.stroke()

      // Center glow
      ctx.beginPath()
      ctx.arc(0, 0, size * 0.3, 0, Math.PI * 2)
      ctx.fillStyle = "#fff8dc"
      ctx.fill()

      ctx.restore()
    }

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Emit particles
      if (time - lastEmit.current > 30) {
        particles.current.push(createParticle(mousePos.current.x, mousePos.current.y))
        if (Math.random() > 0.5) {
          particles.current.push(
            createParticle(
              mousePos.current.x + (Math.random() - 0.5) * 20,
              mousePos.current.y + (Math.random() - 0.5) * 20
            )
          )
        }
        lastEmit.current = time
      }

      // Update and draw particles
      particles.current = particles.current.filter((p) => {
        p.life++
        p.x += p.vx
        p.y += p.vy
        p.vy -= 0.02
        p.rotation += p.rotationSpeed
        p.opacity = 1 - p.life / p.maxLife

        if (p.life >= p.maxLife) return false

        drawStar(p.x, p.y, p.size, p.rotation, p.opacity)
        return true
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationRef.current)
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("touchmove", handleTouchMove)
    }
  }, [createParticle])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[60]"
      aria-hidden="true"
    />
  )
}

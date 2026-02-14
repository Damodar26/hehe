"use client"

import { useEffect, useState } from "react"

interface Lantern {
  id: number
  x: number
  size: number
  delay: number
  duration: number
  swayDuration: number
}

function LanternSVG({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size * 1.4}
      viewBox="0 0 40 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Lantern glow */}
      <ellipse cx="20" cy="28" rx="18" ry="22" fill="url(#lanternGlow)" opacity="0.4" />
      {/* Lantern body */}
      <path
        d="M12 16C12 12 16 8 20 8C24 8 28 12 28 16V36C28 40 24 44 20 44C16 44 12 40 12 36V16Z"
        fill="url(#lanternBody)"
        stroke="#b8872e"
        strokeWidth="0.5"
      />
      {/* Inner glow */}
      <ellipse cx="20" cy="26" rx="6" ry="10" fill="#ffd700" opacity="0.6" />
      <ellipse cx="20" cy="26" rx="3" ry="6" fill="#fff8dc" opacity="0.8" />
      {/* Top hook */}
      <path d="M18 8V4C18 3 19 2 20 2C21 2 22 3 22 4V8" stroke="#b8872e" strokeWidth="1" fill="none" />
      {/* Bottom tassel */}
      <line x1="20" y1="44" x2="20" y2="50" stroke="#b8872e" strokeWidth="0.8" />
      <circle cx="20" cy="51" r="1.5" fill="#d4a853" />
      <defs>
        <radialGradient id="lanternGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffd700" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffd700" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lanternBody" x1="12" y1="8" x2="28" y2="44">
          <stop offset="0%" stopColor="#f0d48a" />
          <stop offset="50%" stopColor="#d4a853" />
          <stop offset="100%" stopColor="#b8872e" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function FloatingLanterns() {
  const [lanterns, setLanterns] = useState<Lantern[]>([])

  useEffect(() => {
    const generated: Lantern[] = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 90 + 5,
      size: Math.random() * 20 + 20,
      delay: Math.random() * 12,
      duration: Math.random() * 8 + 10,
      swayDuration: Math.random() * 4 + 4,
    }))
    setLanterns(generated)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden" aria-hidden="true">
      {lanterns.map((lantern) => (
        <div
          key={lantern.id}
          className="absolute animate-float-up"
          style={{
            left: `${lantern.x}%`,
            bottom: "-10%",
            animationDelay: `${lantern.delay}s`,
            animationDuration: `${lantern.duration}s`,
          }}
        >
          <div
            className="animate-sway"
            style={{
              animationDuration: `${lantern.swayDuration}s`,
              animationDelay: `${lantern.delay * 0.5}s`,
            }}
          >
            <LanternSVG size={lantern.size} />
          </div>
        </div>
      ))}
    </div>
  )
}

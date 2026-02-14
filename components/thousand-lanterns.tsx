"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion"

const lanternData = [
  {
    id: 1,
    title: "The Spark",
    emoji: "\u2728",
    message:
      "The first time we met, I was completely smitten. You are, quite simply, the most beautiful human I know. \u2728",
  },
  {
    id: 2,
    title: "The Safe Haven",
    emoji: "\uD83D\uDD6F\uFE0F",
    message:
      "My safe haven. With you, I can be my weirdest self, share my twisted jokes, and yap for hours. You are my warmth. \uD83D\uDD6F\uFE0F",
  },
  {
    id: 3,
    title: "The Bestie",
    emoji: "\uD83C\uDF6F",
    message:
      "To my bestest bestie, my sweet Sasa, my Billu, my precious Honeypie. Laughing with you is my favorite place to be. \uD83C\uDF6F",
  },
  {
    id: 4,
    title: "The Muse",
    emoji: "\uD83D\uDCDA",
    message: "I could listen to you talk forever. \uD83D\uDCDA",
  },
  {
    id: 5,
    title: "The Promise",
    emoji: "\u2764\uFE0F",
    message:
      "I promise to love and protect you through every mood swing and tantrum. Forever yours. Happy Valentine\u2019s Day! \u2764\uFE0F",
  },
]

// ----- Sparkle Burst Effect -----
interface Sparkle {
  id: number
  x: number
  y: number
  size: number
  angle: number
  distance: number
  duration: number
}

function SparkleBurst({ originX, originY }: { originX: number; originY: number }) {
  const [sparkles] = useState<Sparkle[]>(() =>
    Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: originX,
      y: originY,
      size: Math.random() * 6 + 3,
      angle: (i / 18) * Math.PI * 2 + (Math.random() - 0.5) * 0.4,
      distance: Math.random() * 80 + 40,
      duration: Math.random() * 0.4 + 0.5,
    }))
  )

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]" aria-hidden="true">
      {sparkles.map((s) => (
        <motion.div
          key={s.id}
          initial={{
            x: s.x,
            y: s.y,
            scale: 1,
            opacity: 1,
          }}
          animate={{
            x: s.x + Math.cos(s.angle) * s.distance,
            y: s.y + Math.sin(s.angle) * s.distance,
            scale: 0,
            opacity: 0,
          }}
          transition={{ duration: s.duration, ease: "easeOut" }}
          className="absolute"
          style={{ width: s.size, height: s.size }}
        >
          <svg viewBox="0 0 20 20" fill="none" width={s.size} height={s.size}>
            <path
              d="M10 0L12 7L20 10L12 13L10 20L8 13L0 10L8 7Z"
              fill="#ffd700"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}

// ----- Interactive Lantern -----
function InteractiveLantern({
  data,
  index,
  onOpen,
  isAnyOpen,
}: {
  data: (typeof lanternData)[0]
  index: number
  onOpen: (id: number, x: number, y: number) => void
  isAnyOpen: boolean
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 150, damping: 15 })
  const springY = useSpring(mouseY, { stiffness: 150, damping: 15 })

  const handleHover = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) * 0.15
    const dy = (e.clientY - cy) * 0.15
    mouseX.set(dx)
    mouseY.set(dy)
  }

  const handleLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const handleClick = () => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    onOpen(data.id, rect.left + rect.width / 2, rect.top + rect.height / 2)
  }

  // Stagger row positioning for mobile-friendliness
  const yOffset = index % 2 === 0 ? 0 : 20

  return (
    <motion.button
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: yOffset }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.15, duration: 0.7, type: "spring" }}
      style={{ x: springX, y: springY }}
      onMouseMove={handleHover}
      onMouseLeave={handleLeave}
      onClick={handleClick}
      className="relative group flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-2xl"
      aria-label={`Open lantern: ${data.title}`}
      disabled={isAnyOpen}
    >
      {/* Outer glow */}
      <div className="absolute -inset-4 rounded-full bg-gold-glow/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Lantern SVG */}
      <motion.div
        animate={{
          y: [0, -6, 0],
          rotate: [0, 1.5, -1.5, 0],
        }}
        transition={{
          duration: 4 + index * 0.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative"
      >
        <svg
          width="72"
          height="100"
          viewBox="0 0 72 100"
          fill="none"
          className="drop-shadow-[0_0_16px_rgba(255,215,0,0.35)] group-hover:drop-shadow-[0_0_28px_rgba(255,215,0,0.6)] transition-all duration-500"
        >
          {/* Ambient glow */}
          <ellipse cx="36" cy="50" rx="32" ry="40" fill="url(#ambGlow)" opacity="0.35" />
          {/* Body */}
          <path
            d="M18 28C18 20 26 12 36 12C46 12 54 20 54 28V65C54 73 46 80 36 80C26 80 18 73 18 65V28Z"
            fill="url(#bodyGrad)"
            stroke="#b8872e"
            strokeWidth="0.8"
          />
          {/* Panel lines */}
          <line x1="36" y1="14" x2="36" y2="78" stroke="#b8872e" strokeWidth="0.3" opacity="0.4" />
          <line x1="24" y1="18" x2="24" y2="76" stroke="#b8872e" strokeWidth="0.3" opacity="0.25" />
          <line x1="48" y1="18" x2="48" y2="76" stroke="#b8872e" strokeWidth="0.3" opacity="0.25" />
          {/* Inner light */}
          <ellipse cx="36" cy="46" rx="10" ry="16" fill="#ffd700" opacity="0.55" />
          <ellipse cx="36" cy="44" rx="5" ry="9" fill="#fff8dc" opacity="0.7" />
          {/* Top ring */}
          <ellipse cx="36" cy="13" rx="8" ry="2.5" fill="none" stroke="#d4a853" strokeWidth="1.2" />
          {/* Hook */}
          <path d="M32 11V6C32 4 34 2 36 2C38 2 40 4 40 6V11" stroke="#d4a853" strokeWidth="1.2" fill="none" />
          {/* Bottom ring */}
          <ellipse cx="36" cy="79" rx="8" ry="2.5" fill="none" stroke="#d4a853" strokeWidth="1" />
          {/* Tassel */}
          <line x1="36" y1="82" x2="36" y2="92" stroke="#d4a853" strokeWidth="0.8" />
          <circle cx="36" cy="94" r="2" fill="#d4a853" />
          <defs>
            <radialGradient id="ambGlow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#ffd700" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#ffd700" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bodyGrad" x1="18" y1="12" x2="54" y2="80">
              <stop offset="0%" stopColor="#f5dfa0" />
              <stop offset="40%" stopColor="#d4a853" />
              <stop offset="100%" stopColor="#9e7a30" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Label */}
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.15 + 0.4 }}
        className="mt-2 font-script text-gold-light/70 text-lg md:text-xl"
      >
        {data.title}
      </motion.span>
    </motion.button>
  )
}

// ----- Message Card -----
function MessageCard({
  data,
  onClose,
}: {
  data: (typeof lanternData)[0]
  onClose: () => void
}) {
  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-center justify-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-navy-dark/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Card */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 20 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="relative z-10 max-w-md w-full rounded-2xl p-8 md:p-10 text-center"
        style={{
          background: "rgba(19, 24, 69, 0.75)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "1px solid rgba(212, 168, 83, 0.25)",
          boxShadow:
            "0 0 40px rgba(212, 168, 83, 0.15), 0 0 80px rgba(212, 168, 83, 0.08), inset 0 1px 0 rgba(255, 215, 0, 0.1)",
        }}
      >
        {/* Shimmer border effect */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%]"
            style={{
              background:
                "conic-gradient(from 0deg, transparent, rgba(255, 215, 0, 0.15), transparent, rgba(255, 215, 0, 0.1), transparent)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
        </div>

        <div className="relative z-10">
          <p className="font-serif text-gold text-xs tracking-[0.25em] uppercase mb-3">
            {data.title}
          </p>
          <p className="font-script text-gold-light text-2xl md:text-3xl leading-relaxed mb-6">
            {data.message}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="px-6 py-2.5 rounded-full border border-gold/40 text-gold font-serif text-sm tracking-wider hover:bg-gold/10 transition-colors cursor-pointer"
          >
            Close
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ----- Heart Confetti Burst -----
function HeartConfetti() {
  const [hearts] = useState(() =>
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 18 + 10,
      delay: Math.random() * 0.8,
      duration: Math.random() * 2 + 2,
      rotation: Math.random() * 360,
      drift: (Math.random() - 0.5) * 120,
      color:
        i % 4 === 0
          ? "#c2185b"
          : i % 4 === 1
          ? "#ff6090"
          : i % 4 === 2
          ? "#d4a853"
          : "#ffd700",
    }))
  )

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-[100]"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 3, duration: 1 }}
      aria-hidden="true"
    >
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          initial={{
            top: "40%",
            left: `${h.x}%`,
            scale: 0,
            rotate: h.rotation,
            opacity: 1,
          }}
          animate={{
            top: ["40%", "-10%"],
            left: `${h.x + h.drift / 2}%`,
            scale: [0, 1.2, 1],
            rotate: h.rotation + 180,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            ease: "easeOut",
          }}
          className="absolute"
        >
          <svg
            width={h.size}
            height={h.size}
            viewBox="0 0 24 24"
            fill={h.color}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}
    </motion.div>
  )
}

// ----- Golden Rose Button -----
function GoldenRoseButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="flex flex-col items-center"
    >
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        className="relative group flex items-center gap-3 px-10 py-4 rounded-full border-2 border-gold/50 bg-navy-light/60 text-gold font-serif text-lg md:text-xl tracking-wider animate-pulse-gold transition-colors hover:bg-gold/10 hover:border-gold cursor-pointer"
      >
        {/* Rose icon */}
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          className="animate-rose-glow"
        >
          <ellipse
            cx="14"
            cy="12"
            rx="6"
            ry="8"
            fill="#c2185b"
            opacity="0.9"
          />
          <ellipse
            cx="11"
            cy="13"
            rx="4"
            ry="6"
            fill="#e91e78"
            opacity="0.6"
            transform="rotate(-12 11 13)"
          />
          <ellipse
            cx="17"
            cy="13"
            rx="4"
            ry="6"
            fill="#e91e78"
            opacity="0.6"
            transform="rotate(12 17 13)"
          />
          <ellipse
            cx="14"
            cy="10"
            rx="2.5"
            ry="4"
            fill="#ff6090"
            opacity="0.8"
          />
          <line
            x1="14"
            y1="18"
            x2="14"
            y2="26"
            stroke="#2d5a27"
            strokeWidth="1.5"
          />
          <ellipse
            cx="11"
            cy="22"
            rx="3"
            ry="1.5"
            fill="#2d5a27"
            opacity="0.7"
            transform="rotate(-25 11 22)"
          />
        </svg>
        <span>{"Reveal my Valentine"}</span>
        <span className="sr-only">
          Click to reveal the Valentine question
        </span>
      </motion.button>
    </motion.div>
  )
}

// ========== MAIN COMPONENT ==========
export function ThousandLanterns({
  onReveal,
}: {
  onReveal: () => void
}) {
  const [openLantern, setOpenLantern] = useState<number | null>(null)
  const [sparkleOrigin, setSparkleOrigin] = useState<{
    x: number
    y: number
  } | null>(null)
  const [showConfetti, setShowConfetti] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  // Mini starfield specific to this section
  const [miniStars] = useState(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
    }))
  )

  const handleOpenLantern = useCallback((id: number, x: number, y: number) => {
    setSparkleOrigin({ x, y })
    setTimeout(() => {
      setOpenLantern(id)
    }, 200)
    setTimeout(() => {
      setSparkleOrigin(null)
    }, 800)
  }, [])

  const handleCloseLantern = useCallback(() => {
    setOpenLantern(null)
  }, [])

  const handleReveal = () => {
    setShowConfetti(true)
    setTimeout(() => {
      onReveal()
    }, 1200)
  }

  const openData = openLantern
    ? lanternData.find((l) => l.id === openLantern)
    : null

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 px-4 overflow-hidden"
      id="lanterns"
      style={{
        background:
          "linear-gradient(180deg, #0d1040 0%, #0a0e2a 30%, #10153d 60%, #0a0e2a 100%)",
      }}
    >
      {/* Section starfield */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {miniStars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full animate-twinkle"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: star.size > 1.5 ? "#f0d48a" : "#c8c4e0",
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-gold text-glow-gold text-3xl md:text-5xl text-center mb-3"
        >
          The Night of a Thousand Lanterns
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-script text-gold-light/70 text-xl md:text-2xl text-center mb-16"
        >
          {"Tap a lantern to read what\u2019s inside"}
        </motion.p>

        {/* Lantern grid */}
        <div className="flex flex-wrap items-end justify-center gap-8 md:gap-12 mb-20">
          {lanternData.map((lantern, i) => (
            <InteractiveLantern
              key={lantern.id}
              data={lantern}
              index={i}
              onOpen={handleOpenLantern}
              isAnyOpen={openLantern !== null}
            />
          ))}
        </div>

        {/* Golden Rose button */}
        <GoldenRoseButton onClick={handleReveal} />
      </div>

      {/* Sparkle burst */}
      <AnimatePresence>
        {sparkleOrigin && (
          <SparkleBurst
            key={`sparkle-${sparkleOrigin.x}-${sparkleOrigin.y}`}
            originX={sparkleOrigin.x}
            originY={sparkleOrigin.y}
          />
        )}
      </AnimatePresence>

      {/* Message card overlay */}
      <AnimatePresence>
        {openData && (
          <MessageCard
            key={`card-${openData.id}`}
            data={openData}
            onClose={handleCloseLantern}
          />
        )}
      </AnimatePresence>

      {/* Heart confetti */}
      {showConfetti && <HeartConfetti />}
    </section>
  )
}

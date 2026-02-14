"use client"

import { motion, AnimatePresence } from "framer-motion"

interface HeroEntryProps {
  isOpen: boolean
  onOpen: () => void
}

function MagicKeySVG() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="inline-block"
    >
      {/* Key head - ornate circle */}
      <circle cx="16" cy="16" r="10" stroke="#ffd700" strokeWidth="2" fill="none" />
      <circle cx="16" cy="16" r="6" stroke="#d4a853" strokeWidth="1.5" fill="none" />
      <circle cx="16" cy="16" r="3" fill="#ffd700" opacity="0.6" />
      {/* Key shaft */}
      <line x1="26" y1="16" x2="44" y2="16" stroke="#ffd700" strokeWidth="2.5" strokeLinecap="round" />
      {/* Key teeth */}
      <line x1="38" y1="16" x2="38" y2="22" stroke="#ffd700" strokeWidth="2" strokeLinecap="round" />
      <line x1="42" y1="16" x2="42" y2="20" stroke="#ffd700" strokeWidth="2" strokeLinecap="round" />
      {/* Ornamental details on head */}
      <path d="M12 10L16 16L20 10" stroke="#d4a853" strokeWidth="1" fill="none" />
      <path d="M10 14L16 16L10 18" stroke="#d4a853" strokeWidth="1" fill="none" />
    </svg>
  )
}

export function HeroEntry({ isOpen, onOpen }: HeroEntryProps) {
  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ backgroundColor: "#060819" }}
          exit={{
            clipPath: "circle(0% at 50% 50%)",
            transition: { duration: 1.5, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* Decorative top flourish */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="mb-8"
          >
            <svg width="200" height="40" viewBox="0 0 200 40" fill="none" className="mx-auto">
              <path
                d="M20 20C40 5 60 5 80 15C90 20 100 20 100 20C100 20 110 20 120 15C140 5 160 5 180 20"
                stroke="#d4a853"
                strokeWidth="1.5"
                fill="none"
                opacity="0.6"
              />
              <circle cx="100" cy="20" r="3" fill="#d4a853" />
              <circle cx="60" cy="12" r="1.5" fill="#d4a853" opacity="0.5" />
              <circle cx="140" cy="12" r="1.5" fill="#d4a853" opacity="0.5" />
            </svg>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-script text-gold-light text-2xl md:text-3xl mb-4"
          >
            {"Once upon a time..."}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 1, type: "spring" }}
            className="font-serif text-gold text-glow-gold text-4xl md:text-6xl lg:text-7xl text-center mb-4 text-balance px-4"
          >
            A Royal Valentine
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="font-sans text-gold-light/60 text-sm md:text-base mb-12 tracking-widest uppercase"
          >
            A magical tale awaits
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpen}
            className="group relative flex items-center gap-3 px-8 py-4 rounded-full border-2 border-gold/50 bg-navy-light/50 text-gold font-serif text-lg md:text-xl tracking-wider animate-pulse-gold transition-colors hover:bg-gold/10 hover:border-gold cursor-pointer"
          >
            <MagicKeySVG />
            <span>{"Enter the Kingdom"}</span>
            <span className="sr-only">Click to enter the Valentine website</span>
          </motion.button>

          {/* Bottom flourish */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="mt-12"
          >
            <svg width="120" height="20" viewBox="0 0 120 20" fill="none" className="mx-auto">
              <path
                d="M10 10C30 0 50 0 60 10C70 0 90 0 110 10"
                stroke="#d4a853"
                strokeWidth="1"
                fill="none"
                opacity="0.4"
              />
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

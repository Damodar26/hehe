"use client"

import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function RoyalInvitation() {
  const [answered, setAnswered] = useState(false)
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 })

  const moveNoButton = useCallback(() => {
    const maxX = typeof window !== "undefined" ? window.innerWidth - 120 : 300
    const maxY = 200
    setNoPosition({
      x: Math.random() * maxX - maxX / 2,
      y: Math.random() * maxY - maxY / 2,
    })
  }, [])

  return (
    <section className="relative py-20 md:py-32 px-4" id="invitation">
      <div className="max-w-2xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-gold text-glow-gold text-3xl md:text-5xl mb-4"
        >
          A Royal Invitation
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {/* Decorative scroll border */}
          <div className="glass-card rounded-2xl p-8 md:p-12 mt-8 relative overflow-hidden">
            {/* Corner ornaments */}
            <div className="absolute top-4 left-4 text-gold/30">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                <path d="M0 30L0 10C0 4 4 0 10 0L30 0" stroke="currentColor" strokeWidth="2" fill="none" />
                <circle cx="8" cy="8" r="2" fill="currentColor" />
              </svg>
            </div>
            <div className="absolute top-4 right-4 text-gold/30 scale-x-[-1]">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                <path d="M0 30L0 10C0 4 4 0 10 0L30 0" stroke="currentColor" strokeWidth="2" fill="none" />
                <circle cx="8" cy="8" r="2" fill="currentColor" />
              </svg>
            </div>
            <div className="absolute bottom-4 left-4 text-gold/30 scale-y-[-1]">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                <path d="M0 30L0 10C0 4 4 0 10 0L30 0" stroke="currentColor" strokeWidth="2" fill="none" />
                <circle cx="8" cy="8" r="2" fill="currentColor" />
              </svg>
            </div>
            <div className="absolute bottom-4 right-4 text-gold/30 scale-[-1]">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                <path d="M0 30L0 10C0 4 4 0 10 0L30 0" stroke="currentColor" strokeWidth="2" fill="none" />
                <circle cx="8" cy="8" r="2" fill="currentColor" />
              </svg>
            </div>

            <AnimatePresence mode="wait">
              {!answered ? (
                <motion.div
                  key="question"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <p className="font-script text-gold-light text-3xl md:text-5xl mb-2">
                    {"Will you be"}
                  </p>
                  <p className="font-script text-rose-petal text-4xl md:text-6xl mb-10">
                    {"my Valentine?"}
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative min-h-[80px]">
                    {/* Yes button - glowing and inviting */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setAnswered(true)}
                      className="relative px-12 py-4 rounded-full bg-gold text-navy font-serif text-xl tracking-wider animate-pulse-gold cursor-pointer z-10"
                    >
                      Yes!
                      <span className="sr-only">Accept the Valentine invitation</span>
                    </motion.button>

                    {/* No button - runs away! */}
                    <motion.button
                      animate={{
                        x: noPosition.x,
                        y: noPosition.y,
                      }}
                      transition={{ type: "spring", stiffness: 500, damping: 15 }}
                      onHoverStart={moveNoButton}
                      onTouchStart={moveNoButton}
                      className="px-8 py-3 rounded-full border border-gold/30 text-gold/50 font-serif text-sm tracking-wider hover:border-gold/30 cursor-pointer z-10"
                    >
                      {"No..."}
                      <span className="sr-only">Decline (but you cannot catch this button)</span>
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="answer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="py-8"
                >
                  {/* Hearts burst animation */}
                  {Array.from({ length: 12 }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{
                        opacity: 1,
                        scale: 0,
                        x: 0,
                        y: 0,
                      }}
                      animate={{
                        opacity: 0,
                        scale: 1.5,
                        x: (Math.random() - 0.5) * 300,
                        y: (Math.random() - 0.5) * 300,
                      }}
                      transition={{
                        duration: 1.5,
                        delay: Math.random() * 0.5,
                        ease: "easeOut",
                      }}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="#c2185b">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </motion.div>
                  ))}

                  <p className="font-script text-rose-petal text-4xl md:text-6xl mb-4">
                    {"I knew it!"}
                  </p>
                  <p className="font-script text-gold-light text-2xl md:text-3xl mb-2">
                    {"You've made my fairy tale come true"}
                  </p>
                  <div className="mt-6">
                    <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="mx-auto">
                      <path
                        d="M30 52l-2.9-2.64C13.8 37.36 6 30.28 6 21.5 6 14.42 11.42 9 18.5 9c4.35 0 8.52 2.03 11.5 5.23C33 11.03 37.15 9 41.5 9 48.58 9 54 14.42 54 21.5c0 8.78-7.8 15.86-21.1 27.87L30 52z"
                        fill="#c2185b"
                      />
                      <path
                        d="M30 52l-2.9-2.64C13.8 37.36 6 30.28 6 21.5 6 14.42 11.42 9 18.5 9c4.35 0 8.52 2.03 11.5 5.23C33 11.03 37.15 9 41.5 9 48.58 9 54 14.42 54 21.5c0 8.78-7.8 15.86-21.1 27.87L30 52z"
                        fill="url(#heartGlow)"
                      />
                      <defs>
                        <radialGradient id="heartGlow" cx="0.5" cy="0.4" r="0.5">
                          <stop offset="0%" stopColor="#ff6090" stopOpacity="0.8" />
                          <stop offset="100%" stopColor="#c2185b" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                    </svg>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

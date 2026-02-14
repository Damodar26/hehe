"use client"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { StarrySky } from "@/components/starry-sky"
import { FloatingLanterns } from "@/components/floating-lanterns"
import { HeroEntry } from "@/components/hero-entry"
import { StorybookGallery } from "@/components/storybook-gallery"
import { PixieDustCursor } from "@/components/pixie-dust-cursor"
import { ThousandLanterns } from "@/components/thousand-lanterns"
import { RoyalInvitation } from "@/components/royal-invitation"
import { MusicPlayer } from "@/components/music-player"
import { SectionDivider } from "@/components/section-divider"
import { Footer } from "@/components/footer"

export default function Page() {
  const [isOpen, setIsOpen] = useState(false)
  const [showValentine, setShowValentine] = useState(false)
  const valentineRef = useRef<HTMLDivElement>(null)

  const handleReveal = () => {
    setShowValentine(true)
    // Scroll to the Valentine section after a brief delay
    setTimeout(() => {
      valentineRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
    }, 1400)
  }

  return (
    <div className="relative min-h-screen bg-navy overflow-x-hidden">
      {/* Background layers */}
      <StarrySky />
      <FloatingLanterns />

      {/* Pixie dust mouse trail */}
      {isOpen && <PixieDustCursor />}

      {/* Hero entry gate */}
      <HeroEntry isOpen={isOpen} onOpen={() => setIsOpen(true)} />

      {/* Main content - only visible after entry */}
      {isOpen && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="relative z-10"
        >
          {/* Welcome header */}
          <section className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-20">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="text-center"
            >
              <p className="font-script text-gold-light/70 text-xl md:text-2xl mb-4">
                {"Welcome, my love, to"}
              </p>
              <h1 className="font-serif text-gold text-glow-gold text-4xl md:text-6xl lg:text-7xl mb-6 text-balance">
                Our Enchanted Kingdom
              </h1>
              <p className="font-sans text-gold-light/50 text-sm md:text-base max-w-md mx-auto leading-relaxed">
                {"A magical journey through our story, crafted with love and a sprinkle of pixie dust."}
              </p>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5, duration: 1 }}
              className="mt-16"
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="flex flex-col items-center gap-2"
              >
                <p className="font-serif text-gold/40 text-xs tracking-[0.2em] uppercase">
                  Scroll to explore
                </p>
                <svg width="20" height="30" viewBox="0 0 20 30" fill="none" className="text-gold/40">
                  <rect x="1" y="1" width="18" height="28" rx="9" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  <motion.circle
                    cx="10"
                    cy="10"
                    r="3"
                    fill="currentColor"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                </svg>
              </motion.div>
            </motion.div>
          </section>

          <SectionDivider />

          {/* Storybook gallery */}
          <StorybookGallery />

          <SectionDivider />

          {/* Night of a Thousand Lanterns */}
          <ThousandLanterns onReveal={handleReveal} />

          <SectionDivider />

          {/* Royal invitation - revealed by the Golden Rose button */}
          <div ref={valentineRef}>
            {showValentine ? (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
              >
                <RoyalInvitation />
              </motion.div>
            ) : (
              <section className="py-20 md:py-32 px-4 text-center">
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="font-script text-gold/40 text-xl md:text-2xl"
                >
                  {"Something magical awaits above..."}
                </motion.p>
              </section>
            )}
          </div>

          <SectionDivider />

          {/* Footer */}
          <Footer />
        </motion.main>
      )}

      {/* Music player */}
      {isOpen && <MusicPlayer />}
    </div>
  )
}

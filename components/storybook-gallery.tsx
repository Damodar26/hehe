"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

const pages = [
  {
    image: "/images/gallery-1.jpg",
    quote: "You are my greatest adventure.",
    attribution: "- Up",
  },
  {
    image: "/images/gallery-2.jpg",
    quote: "At last I see the light, and it's like the fog has lifted.",
    attribution: "- Tangled",
  },
  {
    image: "/images/gallery-3.jpg",
    quote: "So this is love. So this is what makes life divine.",
    attribution: "- Cinderella",
  },
  {
    image: "/images/gallery-4.jpg",
    quote: "Love is putting someone else's needs before yours.",
    attribution: "- Frozen",
  },
  {
    image: "/images/gallery-5.jpg",
    quote: "I'd rather die tomorrow than live a hundred years without knowing you.",
    attribution: "- Pocahontas",
  },
]

const pageVariants = {
  enter: (direction: number) => ({
    rotateY: direction > 0 ? 90 : -90,
    opacity: 0,
    scale: 0.9,
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    rotateY: direction < 0 ? 90 : -90,
    opacity: 0,
    scale: 0.9,
  }),
}

export function StorybookGallery() {
  const [[currentPage, direction], setPage] = useState([0, 0])

  const paginate = (newDirection: number) => {
    const nextPage = currentPage + newDirection
    if (nextPage >= 0 && nextPage < pages.length) {
      setPage([nextPage, newDirection])
    }
  }

  const page = pages[currentPage]

  return (
    <section className="relative py-20 md:py-32 px-4" id="storybook">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-gold text-glow-gold text-3xl md:text-5xl text-center mb-4"
        >
          Our Storybook
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-script text-gold-light/70 text-xl md:text-2xl text-center mb-12"
        >
          {"Every love story is beautiful, but ours is my favorite"}
        </motion.p>

        {/* Book container */}
        <div className="relative glass-card rounded-2xl p-4 md:p-8" style={{ perspective: "1200px" }}>
          {/* Leather book texture border */}
          <div className="absolute inset-0 rounded-2xl border-2 border-gold/20 pointer-events-none" />

          {/* Book spine accent */}
          <div className="absolute left-1/2 top-4 bottom-4 w-px bg-gold/10 hidden md:block" />

          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentPage}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                rotateY: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.3 },
              }}
              className="flex flex-col md:flex-row gap-6 md:gap-8 items-center"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Image side */}
              <div className="w-full md:w-1/2 aspect-[4/3] relative rounded-xl overflow-hidden">
                <Image
                  src={page.image}
                  alt={`Storybook page ${currentPage + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority={currentPage === 0}
                />
                <div className="absolute inset-0 bg-navy/20" />
                {/* Decorative corner accents */}
                <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-gold/40 rounded-tl" />
                <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-gold/40 rounded-tr" />
                <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-gold/40 rounded-bl" />
                <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-gold/40 rounded-br" />
              </div>

              {/* Quote side */}
              <div className="w-full md:w-1/2 flex flex-col items-center justify-center text-center py-4 md:py-8">
                <svg width="40" height="30" viewBox="0 0 40 30" fill="none" className="mb-4 opacity-40">
                  <path d="M0 30V18C0 6 8 0 18 0V6C12 6 8 10 8 14H16V30H0ZM24 30V18C24 6 32 0 42 0V6C36 6 32 10 32 14H40V30H24Z" fill="#d4a853" />
                </svg>
                <p className="font-script text-gold-light text-2xl md:text-3xl lg:text-4xl mb-4 leading-relaxed">
                  {page.quote}
                </p>
                <p className="font-serif text-gold/60 text-sm tracking-widest uppercase">
                  {page.attribution}
                </p>
                <div className="mt-6 flex items-center gap-2">
                  {pages.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage([i, i > currentPage ? 1 : -1])}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        i === currentPage
                          ? "bg-gold w-6"
                          : "bg-gold/30 hover:bg-gold/50"
                      }`}
                      aria-label={`Go to page ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation arrows */}
          <button
            onClick={() => paginate(-1)}
            disabled={currentPage === 0}
            className="absolute left-2 md:-left-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full glass-card flex items-center justify-center text-gold hover:text-gold-light transition-colors disabled:opacity-30 disabled:cursor-not-allowed z-10"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <button
            onClick={() => paginate(1)}
            disabled={currentPage === pages.length - 1}
            className="absolute right-2 md:-right-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full glass-card flex items-center justify-center text-gold hover:text-gold-light transition-colors disabled:opacity-30 disabled:cursor-not-allowed z-10"
            aria-label="Next page"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>

        {/* Page counter */}
        <p className="text-center mt-4 font-serif text-gold/40 text-sm tracking-widest">
          {`Page ${currentPage + 1} of ${pages.length}`}
        </p>
      </div>
    </section>
  )
}

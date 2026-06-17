"use client"

import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

const springConfig = { stiffness: 80, damping: 30, restDelta: 0.001 }

const fadeUpVariants: any = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
}

export function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  // removed vertical scroll transform for the main image

  const rawOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const opacity = useSpring(rawOpacity, springConfig)

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#FBF3E3] noise-overlay"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#FBF3E3] via-[#E0A235]/5 to-[#FBF3E3]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Text Content */}
          <motion.div style={{ opacity }} className="space-y-5">
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex items-center gap-2 bg-[#2A1810] text-[#FBF3E3] px-3 py-1.5 rounded-full text-xs font-medium tracking-wider"
            >
              <span className="w-2 h-2 bg-[#E0A235] rounded-full" />
              AUTHENTIC ETHIOPIAN SNACK
            </motion.div>

            <div className="space-y-1">
              <motion.h1
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                custom={1}
                className="text-5xl md:text-7xl font-serif font-black tracking-tight text-[#2A1810] leading-[0.95]"
              >
                Crunch Into
              </motion.h1>
              <motion.h1
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                custom={2}
                className="text-5xl md:text-7xl font-serif font-black tracking-tight text-[#E0A235] leading-[0.95]"
              >
                Tradition
              </motion.h1>
              <motion.p
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                custom={3}
                className="text-lg md:text-xl text-[#2A1810]/70 leading-relaxed pt-3 max-w-md"
              >
                Golden, hand-fried qoqer biscuits made the way they&apos;ve been made for generations. The perfect crunch
                to have with your Tea.
              </motion.p>
            </div>

            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={4}
              className="flex flex-wrap gap-3 pt-2"
            >
              <motion.button
                className="bg-[#E0A235] text-[#2A1810] px-6 py-3 rounded-full font-bold text-sm tracking-wide flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                Shop the Crunch
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.button>
              <motion.button
                className="border-2 border-[#2A1810] text-[#2A1810] px-6 py-3 rounded-full font-bold text-sm tracking-wide"
                whileHover={{ scale: 1.02, backgroundColor: "#2A1810", color: "#FBF3E3" }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                Explore Flavours
              </motion.button>
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={5}
              className="flex flex-wrap gap-4 pt-2"
            >
              {["All Natural", "Hand Fried", "No Preservatives", "Coffee's Best Friend"].map((benefit) => (
                <div key={benefit} className="flex items-center gap-2 text-xs text-[#2A1810]/60">
                  <div className="w-1.5 h-1.5 bg-[#E0A235] rounded-full" />
                  {benefit}
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div className="relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-[#E0A235]/25 blur-[80px] rounded-full scale-90" />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                <Image
                  src="/images/qoqer-main.png"
                  alt="A plate of golden Ethiopian qoqer fried biscuits with berbere dipping sauce"
                  width={460}
                  height={460}
                  className="relative z-10 drop-shadow-2xl rounded-3xl object-cover aspect-square"
                  priority
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

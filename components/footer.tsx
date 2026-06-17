"use client"

import { motion, useInView } from "framer-motion"
import { useState, useRef } from "react"
import Link from "next/link"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

export function Footer() {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const footerRef = useRef(null)
  const isInView = useInView(footerRef, { once: true, margin: "-100px" })

  const handleSubmit = () => {
    setIsSubmitting(true)
    setTimeout(() => setIsSubmitting(false), 2000)
  }

  const footerLinks = [
    {
      title: "Biscuits",
      links: ["Classic Qoqer", "Honey Glazed", "Berbere Spiced", "Gift Tins"],
    },
    {
      title: "Quick Links",
      links: ["Home", "Our Biscuits", "Why Qoqer", "Stockists"],
    },
    {
      title: "Company",
      links: ["Our Story", "Wholesale", "Press", "Contact"],
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
    },
  ]

  return (
    <footer ref={footerRef} className="relative bg-[#2A1810] pt-16 pb-6 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-serif font-black text-[#FBF3E3] tracking-tight leading-[0.95]">
            <span className="block">Ready For</span>
            <span className="block text-[#E0A235]">The Crunch?</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-xl mx-auto mb-12"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full bg-[#FBF3E3]/5 border-2 border-[#FBF3E3]/20 rounded-xl px-4 py-3 text-[#FBF3E3] placeholder:text-[#FBF3E3]/40 text-sm focus:outline-none focus:border-[#E0A235] transition-all duration-300"
              />
            </div>
            <motion.button
              className="bg-[#E0A235] text-[#2A1810] px-6 py-3 rounded-xl font-bold text-sm tracking-wide whitespace-nowrap"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={handleSubmit}
            >
              {isSubmitting ? "Joining..." : "Get Fresh Drops"}
            </motion.button>
          </div>
          <p className="text-[#FBF3E3]/40 text-xs mt-2 text-center">
            Join our table. Fresh batch news, recipes, and offers — no spam.
          </p>
        </motion.div>

        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-[#FBF3E3]/60 text-xs max-w-xl mx-auto leading-relaxed">
            Qoqer is a traditional Ethiopian deep-fried biscuit, hand-made in small batches with simple, honest
            ingredients. Crunchy, golden, and made to share.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-[#FBF3E3]/10"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {footerLinks.map((section) => (
            <motion.div key={section.title} variants={itemVariants}>
              <h4 className="font-bold text-[#FBF3E3] text-sm mb-3">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-[#FBF3E3]/60 hover:text-[#E0A235] text-xs transition-colors inline-block"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-[#FBF3E3]/10 gap-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <span className="text-xl font-serif font-black">
            <span className="text-[#FBF3E3]">Qo</span>
            <span className="text-[#E0A235]">qer</span>
          </span>

          <p className="text-[#FBF3E3]/40 text-xs">© 2026 Qoqer. All rights reserved.</p>

          <p className="text-[#FBF3E3]/30 text-xs">made with crunch</p>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[15rem] md:text-[26rem] font-serif font-black text-[#FBF3E3]/[0.02] pointer-events-none select-none leading-none">
        Qoqer
      </div>
    </footer>
  )
}

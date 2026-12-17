"use client"

import { MessageCircle } from "lucide-react"
import { motion } from "framer-motion"
import { WHATSAPP_URL } from "@/constants/whatsapp"
import { MOTION_EASE } from "@/lib/motion"

export function WhatsAppFloat() {
  // Keep WhatsApp's recognizable green on this floating contact button.
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: MOTION_EASE }}
      className="fixed bottom-4 right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-transparent bg-[#25D366] text-[#070B12] shadow-lg shadow-black/25 transition-colors duration-300 ease-out hover:border-[#070B12]/20 hover:bg-[#7DD3FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8] sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#25D366]/35 motion-safe:animate-ping"
      />
      <MessageCircle aria-hidden="true" className="relative" size={23} strokeWidth={2.25} />
    </motion.a>
  )
}

"use client"

import type { PropsWithChildren } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { MOTION_EASE, MOTION_VARIANTS } from "@/lib/motion"

interface RevealProps extends PropsWithChildren {
  delay?: number
  className?: string
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      variants={MOTION_VARIANTS.reveal}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
        delay: shouldReduceMotion ? 0 : delay,
        ease: MOTION_EASE,
      }}
    >
      {children}
    </motion.div>
  )
}

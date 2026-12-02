"use client"

import { motion, useReducedMotion } from "framer-motion"
import { technologies } from "@/lib/utils"

export function TechLogos() {
    const shouldReduceMotion = useReducedMotion()

    return (
        <div className="w-full">
            <div className="flex flex-wrap gap-3 md:gap-4 w-full">
                {technologies.map((tech, index) => (
                    <motion.div
                        key={tech.name}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                            delay: shouldReduceMotion ? 0 : index * 0.03,
                            duration: shouldReduceMotion ? 0 : 0.4,
                            ease: "easeOut"
                        }}
                        viewport={{ once: true, margin: "-20px" }}
                        className="relative"
                    >
                        <div
                            title={tech.note}
                            aria-label={tech.note ? `${tech.name}: ${tech.note}` : tech.name}
                            className="flex items-center gap-2.5 rounded-full border border-white/10 bg-[#171a16] px-4 py-2 transition-colors duration-200 hover:border-lime-300/30 hover:bg-[#1d211b]"
                        >

                            <span aria-hidden="true" className={`h-2 w-2 rounded-full ${tech.color}`} />

                            <span className="text-sm font-medium tracking-wide text-zinc-200">
                                {tech.name}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
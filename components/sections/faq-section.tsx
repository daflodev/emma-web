"use client"

import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { MOTION_EASE } from "@/lib/motion"

const FAQ_ITEMS = [
  {
    question: "¿Cuánto tarda un sitio web o una plataforma a medida?",
    answer: "Definimos el plazo según alcance, integraciones y entregables acordados.",
  },
  {
    question: "¿El código y los dominios quedan a nombre de nuestra empresa?",
    answer: "Sí. Entregamos el código y configuramos los activos a nombre de su empresa.",
  },
  {
    question: "¿Cómo se organizan los pagos y el seguimiento?",
    answer: "Acordamos pagos por etapas y compartimos avances verificables.",
  },
  {
    question: "¿Ofrecen soporte después del lanzamiento?",
    answer: "Sí. Ofrecemos mantenimiento y mejoras según las necesidades del proyecto.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="divide-y divide-[#1E293B] border-y border-[#1E293B]">
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = openIndex === index
        const answerId = `faq-answer-${index}`

        return (
          <div key={item.question} className="min-w-0">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex min-h-11 w-full min-w-0 items-center justify-between gap-4 py-3.5 text-left text-sm font-medium text-[#F1F5F9] transition-colors duration-300 ease-out hover:text-[#7DD3FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:text-base"
              >
                <span className="min-w-0 break-words">{item.question}</span>
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.25,
                    ease: MOTION_EASE,
                  }}
                  className="min-w-0 shrink-0 break-words font-mono text-[#38BDF8]"
                >
                  +
                </motion.span>
              </button>
            </h3>
            <div
              id={answerId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={`grid overflow-hidden transition-[grid-template-rows] ease-out ${
                shouldReduceMotion ? "duration-0" : "duration-300"
              } ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.25,
                        ease: MOTION_EASE,
                      }}
                      className="min-w-0 break-words pb-3.5 pr-8 text-sm leading-5 text-[#94A3B8]"
                    >
                      {item.answer}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

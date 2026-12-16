"use client"

import { useState } from "react"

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

  return (
    <div className="divide-y divide-[#193526] border-y border-[#193526]">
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
                className="flex min-h-11 w-full min-w-0 items-center justify-between gap-4 py-3.5 text-left text-sm font-medium text-[#E9FBF0] transition-colors duration-200 hover:text-[#96F0B9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75E4A2] sm:text-base"
              >
                <span className="min-w-0 break-words">{item.question}</span>
                <span
                  aria-hidden="true"
                  className="min-w-0 shrink-0 break-words font-mono text-[#75E4A2]"
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <p
              id={answerId}
              hidden={!isOpen}
              className="min-w-0 break-words pb-3.5 pr-8 text-sm leading-5 text-[#94ACA0]"
            >
              {item.answer}
            </p>
          </div>
        )
      })}
    </div>
  )
}

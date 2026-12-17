"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowRight, Code2, Layers3, MessageCircle, UserRound } from "lucide-react"
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion"
import { WHATSAPP_URL } from "@/constants/whatsapp"
import { MOTION_EASE } from "@/lib/motion"

const horizonStars = [
  { left: "8%", top: "38%", delay: "0s", size: "2px" },
  { left: "16%", top: "19%", delay: "1.1s", size: "2px" },
  { left: "24%", top: "48%", delay: "2.2s", size: "3px" },
  { left: "33%", top: "13%", delay: "0.7s", size: "2px" },
  { left: "42%", top: "32%", delay: "1.8s", size: "2px" },
  { left: "58%", top: "22%", delay: "2.6s", size: "2px" },
  { left: "67%", top: "42%", delay: "0.4s", size: "3px" },
  { left: "76%", top: "16%", delay: "1.4s", size: "2px" },
  { left: "85%", top: "35%", delay: "2.1s", size: "2px" },
  { left: "93%", top: "21%", delay: "0.9s", size: "2px" },
]

const metrics = [
  {
    value: 5,
    suffix: "+",
    label: "Años en ingeniería de software",
    Icon: Code2,
  },
  {
    value: 4,
    suffix: "",
    label: "Sistemas en producción",
    Icon: Layers3,
  },
  {
    value: "1a1",
    label: "Trato directo con ingeniería senior",
    Icon: UserRound,
  },
]

const introLetters = [
  { key: "emma-e", value: "E", className: "text-[#F1F5F9]" },
  { key: "emma-m-1", value: "M", className: "text-[#F1F5F9]" },
  { key: "emma-m-2", value: "M", className: "text-[#F1F5F9]" },
  { key: "emma-a", value: "A", className: "text-[#F1F5F9]" },
  { key: "word-space", value: "", className: "w-3 sm:w-5" },
  { key: "web-w", value: "W", className: "text-[#38BDF8]" },
  { key: "web-e", value: "E", className: "text-[#38BDF8]" },
  { key: "web-b", value: "B", className: "text-[#38BDF8]" },
]

function AnimatedMetric({ value }: { value: number | string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.15 })
  const shouldReduceMotion = useReducedMotion()
  const [count, setCount] = useState(value)

  useEffect(() => {
    if (typeof value !== "number" || !isInView) return

    if (shouldReduceMotion) {
      setCount(value)
      return
    }

    let frame = 0
    const start = performance.now()
    const duration = 850

    const updateCount = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const easedProgress = 1 - (1 - progress) ** 3
      setCount(Math.round(value * easedProgress))

      if (progress < 1) {
        frame = requestAnimationFrame(updateCount)
      }
    }

    frame = requestAnimationFrame(updateCount)
    return () => cancelAnimationFrame(frame)
  }, [isInView, shouldReduceMotion, value])

  return <span ref={ref}>{count}</span>
}

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion()
  const [stage, setStage] = useState<"intro" | "ready">("intro")

  useEffect(() => {
    if (shouldReduceMotion === true) {
      setStage("ready")
      return
    }

    if (shouldReduceMotion === null) return

    // To play the intro only once per session, uncomment the sessionStorage check and flag below.
    // if (sessionStorage.getItem("emma-hero-intro") === "played") {
    //   setStage("ready")
    //   return
    // }
    if (window.scrollY > 0) {
      setStage("ready")
      return
    }

    const finishIntro = () => setStage("ready")
    const timeout = window.setTimeout(finishIntro, 1350)
    window.addEventListener("scroll", finishIntro, { passive: true })

    return () => {
      window.removeEventListener("scroll", finishIntro)
      window.clearTimeout(timeout)
    }
  }, [shouldReduceMotion])

  const groupVariants = {
    intro: {},
    ready: {
      transition: {
        delayChildren: shouldReduceMotion ? 0 : 0.1,
        staggerChildren: shouldReduceMotion ? 0 : 0.055,
      },
    },
  }
  const contentVariants = {
    intro: {},
    ready: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.055,
      },
    },
  }
  const elementVariants = {
    intro: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
    ready: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.45,
        ease: MOTION_EASE,
      },
    },
  }
  const letterVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.45,
        ease: MOTION_EASE,
      },
    },
    exit: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : -10,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.55,
        ease: MOTION_EASE,
      },
    },
  }

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate min-w-0 scroll-mt-20 overflow-hidden bg-[#070B12] px-4 pb-6 pt-12 sm:px-6 sm:pt-14 lg:pt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(rgba(56, 189, 248, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at 50% 42%, black 12%, transparent 76%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(56, 189, 248, 0.055) 0%, rgba(56, 189, 248, 0) 68%)",
        }}
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[20%] bottom-0 -z-10">
        <div className="absolute inset-0 z-10">
          {horizonStars.map((star, index) => (
            <span
              key={index}
              className="absolute rounded-full bg-[#F1F5F9] opacity-40 animate-star-twinkle"
              style={{
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                animationDelay: star.delay,
              }}
            />
          ))}
        </div>
        <motion.div
          className="absolute inset-0 z-0"
          initial={
            shouldReduceMotion ? false : { clipPath: "inset(0% 50% 0% 50%)" }
          }
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.95,
            ease: MOTION_EASE,
          }}
        >
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 1440 220"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id="horizon-stroke"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="1440"
                y2="0"
              >
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="48%" stopColor="#38BDF8" />
                <stop offset="50%" stopColor="#F1F5F9" />
                <stop offset="52%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
              <linearGradient
                id="horizon-fill"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="0"
                y2="220"
              >
                <stop offset="0%" stopColor="#111A2B" stopOpacity="0.78" />
                <stop offset="100%" stopColor="#070B12" stopOpacity="0.98" />
              </linearGradient>
            </defs>
            <motion.path
              d="M -40 220 Q 340 95 720 95 Q 1100 95 1480 220 L 1440 220 L 0 220 Z"
              fill="url(#horizon-fill)"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.55,
                delay: shouldReduceMotion ? 0 : 0.45,
                ease: MOTION_EASE,
              }}
            />
            <path
              d="M -40 220 Q 340 95 720 95 Q 1100 95 1480 220"
              fill="none"
              stroke="url(#horizon-stroke)"
              strokeWidth="1.5"
            />
          </svg>
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[43.2%] z-20 h-8 w-8 -translate-x-1/2 -translate-y-1/2"
        >
          <span
            className="animate-horizon-glow absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(56,189,248,0.45) 0%, transparent 70%)",
            }}
          />
          <span className="animate-horizon-glow absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F1F5F9]" />
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#F1F5F9]/80 to-transparent" />
          <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent" />
        </div>
      </div>

      <motion.div
        className="relative w-full"
        initial="intro"
        animate={stage}
        variants={contentVariants}
        style={{ pointerEvents: stage === "ready" ? "auto" : "none" }}
        aria-hidden={stage === "intro"}
        inert={stage === "intro"}
      >
        <motion.div
          variants={groupVariants}
          className="relative mx-auto flex w-full max-w-4xl flex-col items-center text-center"
        >
          <motion.p
            variants={elementVariants}
            className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#38BDF8] sm:text-xs"
          >
            <span aria-hidden="true" className="h-px w-8 bg-[#38BDF8]/70" />
            DESARROLLO WEB &amp; SOFTWARE · COLOMBIA
          </motion.p>

          <motion.h1
            id="hero-title"
            variants={elementVariants}
            className="mt-6 max-w-4xl text-3xl font-semibold leading-[1.08] tracking-tight text-[#F1F5F9] sm:mt-7 sm:text-5xl lg:text-6xl"
          >
            <span className="block">Webs que se ven bien</span>
            <span className="mt-1 block text-[#38BDF8]">y escalan tu negocio.</span>
          </motion.h1>

          <motion.p
            variants={elementVariants}
            className="mt-5 max-w-2xl text-sm leading-6 text-[#94A3B8] sm:text-base sm:leading-7"
          >
            Diseñamos sitios y software a medida para convertir ideas en experiencias digitales
            rápidas, sólidas y listas para crecer.
          </motion.p>

          <motion.div
            variants={groupVariants}
            className="mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
          >
            <motion.a
              variants={elementVariants}
              href="#proyectos"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-6 text-sm font-semibold text-[#070B12] transition-colors duration-300 ease-out hover:bg-[#7DD3FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#38BDF8] sm:w-auto"
            >
              Ver proyectos <ArrowRight aria-hidden="true" size={16} />
            </motion.a>
            <motion.a
              variants={elementVariants}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#1E293B] bg-[#0D131F]/90 px-6 text-sm font-medium text-[#F1F5F9] transition-colors duration-300 ease-out hover:border-[#38BDF8]/50 hover:text-[#7DD3FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#38BDF8] sm:w-auto"
            >
              <MessageCircle aria-hidden="true" className="text-[#38BDF8]" size={17} />
              Hablemos por WhatsApp
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          variants={groupVariants}
          className="relative mx-auto mt-12 grid w-full max-w-5xl grid-cols-1 gap-3 px-2 sm:mt-20 sm:grid-cols-3 sm:gap-4 sm:px-0 xl:max-w-6xl"
        >
          {metrics.map(({ value, suffix = "", label, Icon }) => (
            <motion.article
              key={label}
              variants={elementVariants}
              className="rounded-xl border border-[#1E293B] bg-[#0D131F]/95 p-4 text-left transition-colors duration-300 ease-out hover:border-[#38BDF8]/40 sm:p-5"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#38BDF8]/25 bg-[#38BDF8]/10 text-[#38BDF8]">
                <Icon aria-hidden="true" size={17} />
              </span>
              <p className="mt-3 text-xl font-semibold tracking-tight text-[#F1F5F9] sm:text-2xl">
                <AnimatedMetric value={value} />
                {suffix}
              </p>
              <p className="mt-1 text-xs leading-5 text-[#94A3B8] sm:text-sm">{label}</p>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>

      <div
        className="pointer-events-none absolute inset-0 z-20"
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <motion.div
            role="img"
            aria-label="Emma Web"
            className="flex items-center justify-center text-4xl font-semibold tracking-[0.22em] sm:text-6xl lg:text-7xl"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  delayChildren: shouldReduceMotion ? 0 : 0.25,
                  staggerChildren: shouldReduceMotion ? 0 : 0.055,
                },
              },
            }}
          >
            <AnimatePresence>
              {stage === "intro" &&
                introLetters.map((letter) =>
                  letter.value ? (
                    <motion.span
                      key={letter.key}
                      aria-hidden="true"
                      variants={letterVariants}
                      exit="exit"
                      className={`inline-block ${letter.className}`}
                    >
                      {letter.value}
                    </motion.span>
                  ) : (
                    <span
                      key={letter.key}
                      aria-hidden="true"
                      className={letter.className}
                    />
                  )
                )}
            </AnimatePresence>
          </motion.div>
        </div>
        {stage === "intro" && (
          <button
            type="button"
            onClick={() => setStage("ready")}
            className="pointer-events-auto absolute left-4 right-auto top-[calc(100svh_-_10rem)] bottom-auto inline-flex min-h-11 items-center rounded-full border border-[#1E293B]/80 bg-[#070B12]/50 px-4 text-xs font-medium text-[#94A3B8] transition-colors duration-300 ease-out hover:border-[#38BDF8]/50 hover:text-[#F1F5F9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:bottom-6 sm:left-auto sm:right-6 sm:top-auto"
          >
            Saltar
          </button>
        )}
      </div>
    </section>
  )
}

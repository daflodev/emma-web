"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes" // Asumiendo que usas next-themes
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Sun, Moon } from "lucide-react" // O los iconos que estés usando
import { MOTION_EASE } from "@/lib/motion"

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  // useEffect solo se ejecuta en el cliente
  useEffect(() => {
    setMounted(true)
  }, [])

  // Si no está montado (es decir, si todavía estamos en el servidor), 
  // renderizamos un botón "fantasma" o vacío para evitar el mismatch
  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" className="relative">
        <span className="opacity-0">Cargando...</span>
      </Button>
    )
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative"
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === "dark" ? 180 : 0 }}
        transition={{ duration: 0.3, ease: MOTION_EASE }}
      >
        {/* Aquí va la lógica de tus iconos según el tema */}
        {theme === "dark" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
      </motion.div>
    </Button>
  )
}
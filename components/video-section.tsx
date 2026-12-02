"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Play } from "lucide-react"

export function VideoSection() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="max-w-4xl mx-auto"
    >
      <Card className="overflow-hidden">
        <div className="relative aspect-video bg-muted flex items-center justify-center group cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
          <motion.div className="relative z-10 flex flex-col items-center" whileHover={{ scale: 1.05 }}>
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/80 transition-colors">
              <Play className="w-8 h-8 text-primary-foreground ml-1" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Demo de Aplicación</h3>
            <p className="text-muted-foreground text-center max-w-md">
              Haz clic para ver una demostración en vivo de una de mis aplicaciones más destacadas
            </p>
          </motion.div>
          <img
            src="/video-thumbnail-app-demo.jpg"
            alt="Video thumbnail"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
        </div>
      </Card>
    </motion.div>
  )
}

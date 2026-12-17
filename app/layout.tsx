import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { MotionProvider } from "@/components/motion/motion-provider"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Emma Web | Agencia de Desarrollo Web & Software a Medida",
  description:
    "Emma Web es una agencia de desarrollo web y software a medida. Diseñamos y desarrollamos plataformas digitales de alto rendimiento para empresas.",
  openGraph: {
    title: "Emma Web | Agencia de Desarrollo Web & Software a Medida",
    description:
      "Emma Web es una agencia de desarrollo web y software a medida. Diseñamos y desarrollamos plataformas digitales de alto rendimiento para empresas.",
    locale: "es_ES",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <MotionProvider>
          <Suspense fallback={null}>
            <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
              {children}
              <WhatsAppFloat />
            </ThemeProvider>
          </Suspense>
          <Analytics />
        </MotionProvider>
      </body>
    </html>
  )
}

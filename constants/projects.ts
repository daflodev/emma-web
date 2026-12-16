export interface ProjectCaseStudy {
  title: string
  description: string
  problem: string
  approach: string
  impact: string
  image: string
  technologies: string[]
  demo?: string
}

export const ALL_PROJECTS: ProjectCaseStudy[] = [
  {
    title: "TMS Logístico",
    description:
      "Sistema de gestión de transporte (TMS) para el control operativo de despachos, rutas y trazabilidad de carga.",
    problem:
      "La coordinación de envíos, asignación de flota y trazabilidad manual impedía la visibilidad operativa en tiempo real y demoraba las entregas.",
    approach:
      "Plataforma centralizada para planificar despachos, rastrear rutas en tiempo real, gestionar órdenes de carga y digitalizar la documentación operativa.",
    impact:
      "Unifica el ciclo logístico, centraliza la operación entre administración y flota, y optimiza la visibilidad de entregas.",
    image: "/assets/tms-logistico.png",
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
  },
  {
    title: "Gastronomix OS",
    description:
      "Plataforma SaaS multi-tenant para la operación integral de negocios gastronómicos.",
    problem:
      "La desconexión entre inventarios, comandas y flujos de pedidos fragmentaba la operación y retrasaba el servicio.",
    approach:
      "Arquitectura multi-tenant en Next.js con sincronización en tiempo real para inventarios, pedidos y administración de sedes.",
    impact:
      "Consolida los procesos clave de restaurantes en un solo sistema, listo para escalar múltiples negocios en una sola infraestructura.",
    image: "/assets/multitenant.png",
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma"],
    demo: "https://gastronomix-front.vercel.app/",
  },
  {
    title: "Roland & Rous Pilot",
    description:
      "Experiencia digital y plataforma de reservas para restaurante piloto.",
    problem:
      "Necesidad de un canal digital propio para reservas y menú dinámico sin depender de intermediarios ni perder identidad visual.",
    approach:
      "Sitio interactivo a medida con gestión de reservas en tiempo real, menú optimizado para móviles y animaciones fluidas.",
    impact:
      "Canal digital directo que simplifica la reserva de mesas y el acceso al menú, mejorando la experiencia del comensal.",
    image: "/assets/roland-rous.png",
    technologies: ["React", "Next.js", "Tailwind CSS", "Zod", "Framer Motion"],
    demo: "https://rolandandrous-frontend.vercel.app/",
  },
  {
    title: "Digital Business System",
    description:
      "Dashboard administrativo para control y reventa de servicios digitales.",
    problem:
      "La gestión dispersa de cuentas, activaciones y fechas de vencimiento generaba pérdidas operativas y falta de control.",
    approach:
      "Panel de administración centralizado con control de inventario, alertas de renovación y visualización analítica.",
    impact:
      "Automatiza el seguimiento de renovaciones y centraliza el control de cuentas de servicios en una sola interfaz.",
    image: "/assets/e-commerce.png",
    technologies: ["TypeScript", "Zustand", "Shadcn/ui", "Recharts", "Lucide React"],
    demo: "https://fashion-hub-smoky.vercel.app/",
  },
]
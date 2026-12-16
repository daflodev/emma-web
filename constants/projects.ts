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
    description: "TMS para coordinar despachos, rutas y trazabilidad de carga.",
    problem: "La operación manual retrasaba despachos y ocultaba el estado de cada envío.",
    approach: "Centralizamos planificación, rutas, órdenes y documentos operativos.",
    impact: "Unificamos flota y administración con visibilidad clara de entregas.",
    image: "/assets/tms-logistico.png",
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
  },
  {
    title: "Gastronomix OS",
    description: "SaaS multi-tenant para administrar operaciones gastronómicas.",
    problem: "Inventarios, comandas y pedidos desconectados retrasaban el servicio.",
    approach: "Integramos sedes, inventario y pedidos en una plataforma central.",
    impact: "Centralizamos procesos y habilitamos el crecimiento de múltiples negocios.",
    image: "/assets/multitenant.png",
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma"],
    demo: "https://gastronomix-front.vercel.app/",
  },
  {
    title: "Roland & Rous Pilot",
    description: "Sitio y reservas digitales para un restaurante.",
    problem: "El restaurante necesitaba reservas y menú propios para sus clientes.",
    approach: "Creamos reservas y menú móvil dentro de una experiencia de marca.",
    impact: "Facilitamos reservas directas y acceso al menú desde cualquier dispositivo.",
    image: "/assets/roland-rous.png",
    technologies: ["React", "Next.js", "Tailwind CSS", "Zod", "Framer Motion"],
    demo: "https://rolandandrous-frontend.vercel.app/",
  },
  {
    title: "Digital Business System",
    description: "Panel administrativo para gestionar y revender servicios digitales.",
    problem: "Cuentas y vencimientos dispersos complicaban el control de renovaciones.",
    approach: "Centralizamos inventario, alertas y análisis en un panel administrativo.",
    impact: "Automatizamos renovaciones y ordenamos las cuentas desde una interfaz.",
    image: "/assets/e-commerce.png",
    technologies: ["TypeScript", "Zustand", "Shadcn/ui", "Recharts", "Lucide React"],
    demo: "https://fashion-hub-smoky.vercel.app/",
  },
]

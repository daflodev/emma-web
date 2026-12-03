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
    title: "Gastronomix OS",
    description: "Plataforma SaaS multi-tenant para la operación de negocios gastronómicos.",
    problem:
      "La gestión de inventario y el flujo de pedidos necesitan estar conectados para que el equipo pueda operar con información al día.",
    approach:
      "Construí una plataforma orientada al sector gastronómico con una base multi-tenant y flujos de inventario y pedidos en tiempo real.",
    impact:
      "Reúne en un mismo producto procesos clave de operación y establece una base para servir a múltiples negocios.",
    image: "/assets/multitenant.png",
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma"],
    demo: "https://gastronomix-front.vercel.app/",
  },
  {
    title: "Roland & Rous Pilot",
    description: "Experiencia digital para un restaurante piloto.",
    problem:
      "El restaurante necesitaba presentar su menú y facilitar las reservas sin perder de vista la experiencia en el punto de venta.",
    approach:
      "Desarrollé una experiencia web a medida con menú interactivo y sistema de reservas, cuidando la navegación y la claridad de la interfaz.",
    impact:
      "El piloto ofrece a sus clientes un canal digital unificado para consultar el menú y gestionar reservas.",
    image: "/assets/roland-rous.png",
    technologies: ["React", "Next.js", "Tailwind CSS", "Zod", "Framer Motion"],
    demo: "https://rolandandrous-frontend.vercel.app/",
  },
  {
    title: "Digital Business System",
    description: "Dashboard administrativo para la gestión y reventa de servicios digitales.",
    problem:
      "El control de cuentas, inventario y fechas de activación requiere visibilidad y seguimiento desde una herramienta central.",
    approach:
      "Desarrollé un dashboard administrativo con gestión de inventario y seguimiento de activaciones, usando estado centralizado y componentes de interfaz reutilizables.",
    impact:
      "Centraliza la información operativa de servicios digitales y facilita el seguimiento de cuentas y fechas importantes.",
    image: "/assets/e-commerce.png",
    technologies: ["TypeScript", "Zustand", "Shadcn/ui", "Recharts", "Lucide React"],
    demo: "https://fashion-hub-smoky.vercel.app/",
  },
]

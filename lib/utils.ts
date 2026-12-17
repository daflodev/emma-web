import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export const technologies = [
  { name: "TypeScript", color: "bg-[#38BDF8]", note: "Estándar de tipado para código robusto" },
  { name: "React", color: "bg-[#38BDF8]", note: "Ecosistema para interfaces web" },
  { name: "Next.js", color: "bg-[#38BDF8]", note: "Desarrollo Full-Stack y renderizado del servidor" },
  { name: "NestJS", color: "bg-[#38BDF8]", note: "Backend escalable y modular" },
  { name: "PostgreSQL", color: "bg-[#38BDF8]", note: "Gestión relacional de datos" },
  { name: "Tailwind CSS", color: "bg-[#38BDF8]", note: "Sistema de estilos eficiente" },
  { name: "Zod", color: "bg-[#38BDF8]", note: "Validación de esquemas" },
  { name: "Zustand", color: "bg-[#38BDF8]", note: "Gestión de estado simplificada" },
]
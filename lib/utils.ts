import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export const technologies = [
  { name: "TypeScript", color: "bg-blue-600", note: "Mi estándar para código robusto" },
  { name: "React", color: "bg-blue-500", note: "Ecosistema de interfaces" },
  { name: "Next.js", color: "bg-black", note: "Desarrollo Full-Stack y SSR" },
  { name: "NestJS", color: "bg-red-600", note: "Backend escalable y modular" },
  { name: "PostgreSQL", color: "bg-blue-500", note: "Gestión de bases de datos" },
  { name: "Tailwind CSS", color: "bg-cyan-600", note: "Diseño y estilos eficientes" },
  { name: "Zod", color: "bg-purple-600", note: "Validación de esquemas" },
  { name: "Zustand", color: "bg-orange-500", note: "Gestión de estado simplificada" },
]
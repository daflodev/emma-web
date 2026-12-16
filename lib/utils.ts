import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export const technologies = [
  { name: "TypeScript", color: "bg-[#75E4A2]", note: "Estándar de tipado para código robusto" },
  { name: "React", color: "bg-[#75E4A2]", note: "Ecosistema para interfaces web" },
  { name: "Next.js", color: "bg-[#75E4A2]", note: "Desarrollo Full-Stack y renderizado del servidor" },
  { name: "NestJS", color: "bg-[#75E4A2]", note: "Backend escalable y modular" },
  { name: "PostgreSQL", color: "bg-[#75E4A2]", note: "Gestión relacional de datos" },
  { name: "Tailwind CSS", color: "bg-[#75E4A2]", note: "Sistema de estilos eficiente" },
  { name: "Zod", color: "bg-[#75E4A2]", note: "Validación de esquemas" },
  { name: "Zustand", color: "bg-[#75E4A2]", note: "Gestión de estado simplificada" },
]
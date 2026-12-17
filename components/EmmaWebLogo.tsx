import Image from "next/image"

interface EmmaWebLogoProps {
  src: string
  className?: string
}

export function EmmaWebLogo({
  src,
  className = "",
}: EmmaWebLogoProps) {
  return (
    <span className={`inline-flex w-auto items-center ${className}`}>
      <Image
        src={src}
        alt="Emma Web — Agencia de Desarrollo Web"
        width={440}
        height={220}
        priority
        className="h-full w-auto object-contain mix-blend-lighten hue-rotate-[52deg]"
      />
    </span>
  )
}
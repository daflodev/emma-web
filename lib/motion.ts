export const MOTION_EASE = [0.22, 1, 0.36, 1] as const

export const MOTION_VARIANTS = {
  reveal: {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
}

import type { Transition } from 'motion/react'

export const foundationEase = [0.22, 1, 0.36, 1] as const

export const defaultTransition: Transition = {
  duration: 0.45,
  ease: foundationEase,
}

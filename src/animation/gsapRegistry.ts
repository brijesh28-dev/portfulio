import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let registered = false

export function registerGsapPlugins(): void {
  if (registered) {
    return
  }
  gsap.registerPlugin(ScrollTrigger, useGSAP)
  registered = true
}

registerGsapPlugins()

export { gsap, ScrollTrigger, useGSAP }

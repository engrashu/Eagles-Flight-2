import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const useScrollReveal = (options?: { threshold?: number; y?: number; duration?: number; stagger?: number }) => {
  const ref = useRef<HTMLDivElement>(null)
  const { threshold = 0.15, y = 30, duration = 0.6, stagger = 0.1 } = options || {}

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const children = el.children.length > 0 ? Array.from(el.children) : [el]

    gsap.set(children, { opacity: 0, y })

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: `top ${(1 - threshold) * 100}%`,
      once: true,
      onEnter: () => {
        gsap.to(children, {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          ease: 'power2.out',
        })
      },
    })

    return () => {
      trigger.kill()
    }
  }, [threshold, y, duration, stagger])

  return ref
}

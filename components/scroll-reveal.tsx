"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function ScrollReveal({ children, className = "", delay = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current

    // Wait for Lenis to initialize before setting up animations
    const timer = setTimeout(() => {
      // Set initial state
      gsap.set(element, {
        opacity: 0,
        y: 30,
      })

      const animation = gsap.to(element, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: delay / 1000,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 90%",
          toggleActions: "play none none none",
          once: true,
        },
      })

      return () => {
        animation.kill()
      }
    }, 200) // Small delay to ensure Lenis is ready

    return () => {
      clearTimeout(timer)
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === element) trigger.kill()
      })
    }
  }, [delay])

  return (
    <div ref={ref} className={className} style={{ willChange: "opacity, transform" }}>
      {children}
    </div>
  )
}

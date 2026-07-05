"use client"

import { useEffect, useRef, ReactNode } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface GSAPRevealProps {
  children: ReactNode
  delay?: number
  duration?: number
  y?: number
  x?: number
  scale?: number
  rotation?: number
  stagger?: number
  start?: string
  ease?: string
  className?: string
}

export function GSAPReveal({
  children,
  delay = 0,
  duration = 0.5,
  y = 30,
  x = 0,
  scale = 1,
  rotation = 0,
  stagger = 0,
  start = "top 85%",
  ease = "power2.out",
  className = "",
}: GSAPRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const children = stagger > 0 ? element.children : [element]

    const animation = gsap.fromTo(
      children,
      {
        autoAlpha: 0,
        y,
        x,
        scale: scale === 1 ? undefined : scale,
        rotation: rotation === 0 ? undefined : rotation,
      },
      {
        autoAlpha: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotation: 0,
        duration,
        delay,
        stagger,
        ease,
        scrollTrigger: {
          trigger: element,
          start,
          toggleActions: "play none none none",
          once: true,
        },
      }
    )

    return () => {
      animation.kill()
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === element) st.kill()
      })
    }
  }, [delay, duration, y, x, scale, rotation, stagger, start, ease])

  return (
    <div ref={elementRef} className={className} style={{ willChange: "opacity, transform" }}>
      {children}
    </div>
  )
}

// Specialized reveal components
export function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <GSAPReveal delay={delay} y={30} duration={0.5} className={className}>
      {children}
    </GSAPReveal>
  )
}

export function SlideInLeft({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <GSAPReveal delay={delay} x={-50} y={0} duration={0.5} className={className}>
      {children}
    </GSAPReveal>
  )
}

export function SlideInRight({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <GSAPReveal delay={delay} x={50} y={0} duration={0.5} className={className}>
      {children}
    </GSAPReveal>
  )
}

export function ScaleIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <GSAPReveal delay={delay} scale={0.9} y={0} duration={0.5} ease="back.out(1.7)" className={className}>
      {children}
    </GSAPReveal>
  )
}

export function StaggerFadeIn({
  children,
  stagger = 0.08,
  className = "",
}: {
  children: ReactNode
  stagger?: number
  className?: string
}) {
  return (
    <GSAPReveal stagger={stagger} y={40} duration={0.5} ease="power3.out" className={className}>
      {children}
    </GSAPReveal>
  )
}

"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface GridStaggerProps {
  children: ReactNode
  className?: string
  stagger?: number
  delay?: number
}

export function GridStagger({
  children,
  className = "",
  stagger = 0.15,
  delay = 0,
}: GridStaggerProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    const items = gsap.utils.toArray(container.children) as HTMLElement[]

    // GKC-style stagger animation for grid items
    gsap.fromTo(
      items,
      {
        y: 60,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          toggleActions: "play none none none",
          once: true,
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === container) trigger.kill()
      })
    }
  }, [stagger, delay])

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface AnimatedCounterProps {
  end: number
  duration?: number
  suffix?: string
  prefix?: string
  decimals?: number
  className?: string
}

export function AnimatedCounter({
  end,
  duration = 2,
  suffix = "",
  prefix = "",
  decimals = 0,
  className = "",
}: AnimatedCounterProps) {
  const counterRef = useRef<HTMLSpanElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (!counterRef.current || hasAnimated) return

    const element = counterRef.current
    const counter = { value: 0 }

    // Small delay to ensure Lenis is initialized
    const timer = setTimeout(() => {
      const animation = gsap.to(counter, {
        value: end,
        duration,
        ease: "expo.out",
        onUpdate: () => {
          if (element) {
            element.textContent =
              prefix + Math.floor(counter.value).toString() + suffix
          }
        },
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          toggleActions: "play none none none",
          once: true,
          onEnter: () => setHasAnimated(true),
        },
      })

      return () => {
        animation.kill()
      }
    }, 100)

    return () => {
      clearTimeout(timer)
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === element) trigger.kill()
      })
    }
  }, [end, duration, suffix, prefix, decimals, hasAnimated])

  return (
    <span ref={counterRef} className={className}>
      {prefix}0{suffix}
    </span>
  )
}

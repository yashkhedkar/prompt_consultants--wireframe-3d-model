"use client"

import { useEffect, useRef, RefObject } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Register plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface UseGSAPAnimationOptions {
  from?: gsap.TweenVars
  to: gsap.TweenVars
  trigger?: "onMount" | "onScroll"
  scrollTriggerOptions?: ScrollTrigger.Vars
  dependencies?: any[]
}

export function useGSAPAnimation<T extends HTMLElement>(
  options: UseGSAPAnimationOptions
): RefObject<T | null> {
  const elementRef = useRef<T | null>(null)
  const { from, to, trigger = "onScroll", scrollTriggerOptions, dependencies = [] } = options

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    let animation: gsap.core.Tween | gsap.core.Timeline

    if (trigger === "onMount") {
      // Animate immediately on mount
      if (from) {
        animation = gsap.fromTo(element, from, to)
      } else {
        animation = gsap.to(element, to)
      }
    } else if (trigger === "onScroll") {
      // Animate on scroll
      const scrollConfig: ScrollTrigger.Vars = {
        trigger: element,
        start: "top 80%",
        toggleActions: "play none none none",
        ...scrollTriggerOptions,
      }

      if (from) {
        animation = gsap.fromTo(element, from, { ...to, scrollTrigger: scrollConfig })
      } else {
        animation = gsap.to(element, { ...to, scrollTrigger: scrollConfig })
      }
    }

    return () => {
      animation?.kill()
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === element) {
          st.kill()
        }
      })
    }
  }, dependencies)

  return elementRef
}

// Specific animation hooks
export function useFadeIn<T extends HTMLElement>(delay = 0, dependencies: any[] = []): RefObject<T | null> {
  return useGSAPAnimation<T>({
    from: { autoAlpha: 0, y: 30 },
    to: { autoAlpha: 1, y: 0, duration: 0.6, delay, ease: "power2.out" },
    trigger: "onScroll",
    scrollTriggerOptions: { once: true },
    dependencies,
  })
}

export function useSlideIn<T extends HTMLElement>(
  direction: "left" | "right" | "up" | "down" = "up",
  dependencies: any[] = []
): RefObject<T | null> {
  const fromVars: gsap.TweenVars = { autoAlpha: 0 }

  switch (direction) {
    case "left":
      fromVars.x = -50
      break
    case "right":
      fromVars.x = 50
      break
    case "up":
      fromVars.y = 50
      break
    case "down":
      fromVars.y = -50
      break
  }

  return useGSAPAnimation<T>({
    from: fromVars,
    to: { autoAlpha: 1, x: 0, y: 0, duration: 0.5, ease: "power3.out" },
    trigger: "onScroll",
    scrollTriggerOptions: { once: true },
    dependencies,
  })
}

export function useScaleIn<T extends HTMLElement>(dependencies: any[] = []): RefObject<T | null> {
  return useGSAPAnimation<T>({
    from: { autoAlpha: 0, scale: 0.9 },
    to: { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" },
    trigger: "onScroll",
    scrollTriggerOptions: { once: true },
    dependencies,
  })
}

export function useImageReveal<T extends HTMLElement>(dependencies: any[] = []): RefObject<T | null> {
  return useGSAPAnimation<T>({
    from: { clipPath: "inset(100% 0% 0% 0%)" },
    to: { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power3.inOut" },
    trigger: "onScroll",
    scrollTriggerOptions: { start: "top 80%", once: true },
    dependencies,
  })
}

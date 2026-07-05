"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "lenis"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    // Initialize Lenis smooth scroll (GKC-style)
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom easing
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 2,
      infinite: false,
    })

    lenisRef.current = lenis

    // Connect Lenis with GSAP ScrollTrigger (GKC pattern)
    lenis.on("scroll", ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    // Configure ScrollTrigger for Lenis
    ScrollTrigger.config({
      limitCallbacks: true,
      syncInterval: 150,
      autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
    })

    // Set default animation ease
    gsap.defaults({
      ease: "power2.out",
      duration: 0.5,
    })

    // Batch ScrollTriggers for performance
    ScrollTrigger.batch("[data-animate]", {
      onEnter: (elements) => {
        gsap.to(elements, {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
        })
      },
      once: true,
    })

    // Refresh ScrollTrigger after Lenis setup
    ScrollTrigger.refresh()

    // Cleanup
    return () => {
      lenis.destroy()
      gsap.ticker.remove((time) => lenis.raf(time * 1000))
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return <>{children}</>
}

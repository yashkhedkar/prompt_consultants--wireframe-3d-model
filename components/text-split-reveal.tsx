"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import SplitType from "split-type"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface TextSplitRevealProps {
  children: string
  className?: string
  stagger?: number
  duration?: number
  delay?: number
  type?: "lines" | "words" | "chars"
}

export function TextSplitReveal({
  children,
  className = "",
  stagger = 0.05,
  duration = 0.8,
  delay = 0,
  type = "words",
}: TextSplitRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current

    // GKC-style: Use SplitType for proper text splitting
    const split = new SplitType(container, {
      types: type,
      tagName: "span",
    })

    // Get the split elements
    let elements: HTMLElement[] = []
    if (type === "lines" && split.lines) {
      elements = split.lines
    } else if (type === "words" && split.words) {
      elements = split.words
    } else if (type === "chars" && split.chars) {
      elements = split.chars
    }

    // Wrap each element for overflow hidden effect
    elements.forEach((el) => {
      const wrapper = document.createElement("span")
      wrapper.style.display = type === "lines" ? "block" : "inline-block"
      wrapper.style.overflow = "hidden"
      wrapper.style.verticalAlign = "top"

      if (el.parentNode) {
        el.parentNode.insertBefore(wrapper, el)
        wrapper.appendChild(el)
      }

      el.style.display = type === "lines" ? "block" : "inline-block"
    })

    // GKC-style GSAP animation with improved timing
    gsap.fromTo(
      elements,
      {
        y: "110%",
        opacity: 0,
      },
      {
        y: "0%",
        opacity: 1,
        duration,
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
      // Cleanup
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === container) trigger.kill()
      })
      split.revert()
    }
  }, [children, stagger, duration, delay, type])

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  )
}

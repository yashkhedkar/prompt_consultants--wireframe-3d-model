import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

// Easing functions matching GKC
export const ease = {
  power2Out: "power2.out",
  power3Out: "power3.out",
  expoOut: "expo.out",
  backOut: "back.out(1.7)",
  elastic: "elastic.out(1, 0.3)",
}

// Fade in animation
export const fadeIn = (element: HTMLElement, delay = 0) => {
  gsap.fromTo(
    element,
    {
      autoAlpha: 0,
      y: 30,
    },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.6,
      delay,
      ease: ease.power2Out,
    }
  )
}

// Stagger fade in for multiple elements
export const staggerFadeIn = (elements: HTMLElement[], staggerAmount = 0.1) => {
  gsap.fromTo(
    elements,
    {
      autoAlpha: 0,
      y: 40,
    },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.5,
      stagger: staggerAmount,
      ease: ease.power3Out,
    }
  )
}

// Scroll-triggered fade in
export const scrollFadeIn = (element: HTMLElement, startPosition = "top 85%") => {
  gsap.fromTo(
    element,
    {
      autoAlpha: 0,
      y: 30,
    },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.6,
      ease: ease.power2Out,
      scrollTrigger: {
        trigger: element,
        start: startPosition,
        toggleActions: "play none none none",
        once: true,
      },
    }
  )
}

// Scroll-triggered stagger
export const scrollStagger = (
  elements: HTMLElement[],
  startPosition = "top 80%",
  staggerAmount = 0.08
) => {
  gsap.fromTo(
    elements,
    {
      autoAlpha: 0,
      y: 40,
    },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.5,
      stagger: staggerAmount,
      ease: ease.power3Out,
      scrollTrigger: {
        trigger: elements[0],
        start: startPosition,
        toggleActions: "play none none none",
        once: true,
      },
    }
  )
}

// Image reveal with clip-path
export const imageReveal = (element: HTMLElement, startPosition = "top 80%") => {
  gsap.fromTo(
    element,
    {
      clipPath: "inset(100% 0% 0% 0%)",
    },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 0.8,
      ease: ease.power3Out,
      scrollTrigger: {
        trigger: element,
        start: startPosition,
        toggleActions: "play none none none",
        once: true,
      },
    }
  )
}

// Scale on scroll
export const scaleOnScroll = (element: HTMLElement, maxScale = 1.1) => {
  gsap.to(element, {
    scale: maxScale,
    ease: "none",
    scrollTrigger: {
      trigger: element,
      start: "top bottom",
      end: "top top",
      scrub: 1,
    },
  })
}

// Number counter animation
export const animateCounter = (
  element: HTMLElement,
  endValue: number,
  duration = 2,
  startPosition = "top 80%"
) => {
  gsap.fromTo(
    element,
    { innerText: 0 },
    {
      innerText: endValue,
      duration,
      ease: ease.expoOut,
      snap: { innerText: 1 },
      scrollTrigger: {
        trigger: element,
        start: startPosition,
        toggleActions: "play none none none",
      },
      onUpdate: function () {
        element.innerText = Math.ceil(parseFloat(element.innerText)).toString()
      },
    }
  )
}

// Parallax effect with GSAP
export const parallaxScroll = (element: HTMLElement, speed = 0.5) => {
  gsap.to(element, {
    y: () => window.innerHeight * speed,
    ease: "none",
    scrollTrigger: {
      trigger: element,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  })
}

// Pin section
export const pinSection = (element: HTMLElement, duration = "100%") => {
  ScrollTrigger.create({
    trigger: element,
    pin: true,
    start: "top top",
    end: `+=${duration}`,
    pinSpacing: false,
  })
}

// Horizontal scroll section
export const horizontalScroll = (container: HTMLElement, wrapper: HTMLElement) => {
  const sections = gsap.utils.toArray<HTMLElement>(".horizontal-section", container)

  gsap.to(sections, {
    xPercent: -100 * (sections.length - 1),
    ease: "none",
    scrollTrigger: {
      trigger: wrapper,
      pin: true,
      scrub: 1,
      end: () => `+=${container.scrollWidth}`,
    },
  })
}

// Refresh ScrollTrigger (call after dynamic content loads)
export const refreshScrollTrigger = () => {
  ScrollTrigger.refresh()
}

// Kill all ScrollTriggers
export const killAllScrollTriggers = () => {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
}

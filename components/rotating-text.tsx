"use client"

import { useState, useEffect } from "react"

interface RotatingTextProps {
  words: string[]
  interval?: number
}

export function RotatingText({ words, interval = 2000 }: RotatingTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % words.length)
    }, interval)

    return () => clearInterval(timer)
  }, [words.length, interval])

  return <span className="inline-block min-w-[200px] transition-opacity duration-300">{words[currentIndex]}</span>
}

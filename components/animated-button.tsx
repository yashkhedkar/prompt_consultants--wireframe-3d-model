"use client"

import { ReactNode, useState } from "react"
import Link from "next/link"

interface AnimatedButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: "primary" | "secondary" | "green" | "white-slide-primary" | "white-slide-green" | "primary-slide-white" | "fluid" | "fluid-green"
  className?: string
}

export function AnimatedButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
}: AnimatedButtonProps) {
  const [isPressed, setIsPressed] = useState(false)

  const handleTouchStart = () => setIsPressed(true)
  const handleTouchEnd = () => setIsPressed(false)
  const baseClasses =
    "relative inline-block px-8 py-4 text-sm uppercase tracking-wider font-medium overflow-hidden group transition-all duration-1000"

  const variantClasses = {
    primary:
      "border-2 border-primary text-primary hover:text-white active:text-white focus:text-white outline-none",
    secondary:
      "border-2 border-white text-white hover:text-primary active:text-primary focus:text-primary outline-none",
    green:
      "border-2 border-accent-green text-accent-green hover:text-white active:text-white focus:text-white outline-none",
    "white-slide-primary":
      "border-2 border-white text-white hover:text-black active:text-black focus:text-black outline-none",
    "white-slide-green":
      "border-2 border-[#57A233] bg-[#57A233] text-white hover:text-black active:text-black focus:text-black outline-none",
    "primary-slide-white":
      "border-2 border-primary bg-primary text-white hover:text-black active:text-black focus:text-black outline-none",
    fluid:
      "bg-white text-neutral-900 hover:text-white outline-none",
    "fluid-green":
      "bg-white text-neutral-900 hover:text-white outline-none",
  }

  const fillClasses = {
    primary: "bg-primary",
    secondary: "bg-white",
    green: "bg-accent-green",
    "white-slide-primary": "bg-white",
    "white-slide-green": "bg-white",
    "primary-slide-white": "bg-white",
    fluid: "bg-primary",
    "fluid-green": "bg-[#57a233]",
  }

  const content = (
    <>
      {/* Fill effect */}
      {(variant === 'fluid' || variant === 'fluid-green') ? (
        <span
          className={`absolute bottom-0 left-0 w-[30rem] h-[30rem] ${fillClasses[variant]} rounded-full translate-y-1/2 -translate-x-1/2 transform scale-0 transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-100`}
        />
      ) : (
        <span
          className={`absolute inset-0 ${fillClasses[variant]} transform transition-transform duration-500 ease-out ${isPressed ? 'translate-x-0 !duration-200' : '-translate-x-full group-hover:translate-x-0'
            }`}
        />
      )}
      {/* Text */}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  )

  if (href) {
    return (
      <Link
        href={href}
        className={`${baseClasses} ${variantClasses[variant]} ${className}`}
        style={{ WebkitTapHighlightColor: "transparent" }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseEnter={() => setIsPressed(true)}
        onMouseLeave={() => setIsPressed(false)}
      >
        {content}
      </Link>
    )
  }

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={{ WebkitTapHighlightColor: "transparent" }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setIsPressed(true)}
      onMouseLeave={() => setIsPressed(false)}
    >
      {content}
    </button>
  )
}
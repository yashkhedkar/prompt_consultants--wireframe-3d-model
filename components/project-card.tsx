"use client"

import Link from "next/link"
import dynamic from "next/dynamic"
import { Skeleton } from "@/components/ui/skeleton"
import { ParallaxText } from "./parallax-text"
import type { ReactNode } from "react"
import { ParallaxZoomImage } from "@/components/parallax-zoom-image"

interface ProjectCardProps {
  href: string
  imageSrc: string
  imageAlt: string
  category?: string
  title: ReactNode
  description?: ReactNode 
  className?: string
  imageSpeed?: number
}

export function ProjectCard({
  href,
  imageSrc,
  imageAlt,
  category,
  title,
  description,
  className = "",
  imageSpeed = 0.25,
}: ProjectCardProps) {
  return (
    <Link href={href} className={`group block ${className}`}>
      {/* Image with GKC-style hover overlay */}
      <div className="relative overflow-hidden mb-4 transition-transform duration-400 ease-out group-hover:-translate-y-2">
        <ParallaxZoomImage
          src={imageSrc}
          alt={imageAlt}
          className="aspect-4/3"
          sizes="(max-width:640px) 100vw, 50vw"
          priority={false}
        />
        {/* Dark overlay gradient on hover */}
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
      </div>

      {/* Content */}
      <ParallaxText speed={0.08}>
        <div>
          {category && (
            <div className="text-xs uppercase tracking-wider text-neutral-500 mb-2">
              {category}
            </div>
          )}
          <h3 className="text-2xl font-light mb-2 group-hover:text-primary transition-colors duration-300">
            {title}
          </h3>
          {description && (
            <div className="text-neutral-600">{description}</div>
          )}
        </div>
      </ParallaxText>
    </Link>
  )
}

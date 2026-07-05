"use client"

import React, { useEffect, useRef, useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, ArrowRight, ShieldCheck, Settings, Factory, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger)
}

const brands = [
    {
        name: "KSB",
        description: "Complete range of spare parts for KSB boiler feed pumps including impellers, wear rings, shafts, and mechanical seals.",
        icon: Settings
    },
    {
        name: "Sulzer",
        description: "Genuine Sulzer components for all pump series with certified quality and guaranteed performance.",
        icon: ShieldCheck
    },
    {
        name: "Weir Group",
        description: "Authorized supplier of Weir pump components and replacement assemblies for critical applications.",
        icon: Factory
    },
    {
        name: "KSB",
        description: "Complete range of spare parts for KSB boiler feed pumps including impellers, wear rings, shafts, and mechanical seals.",
        icon: Settings
    },
    {
        name: "Sulzer",
        description: "Genuine Sulzer components for all pump series with certified quality and guaranteed performance.",
        icon: ShieldCheck
    },
    {
        name: "Weir Group",
        description: "Authorized supplier of Weir pump components and replacement assemblies for critical applications.",
        icon: Factory
    }
]

export function BrandCards() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' })
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (containerRef.current) {
            gsap.fromTo(containerRef.current,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 80%"
                    }
                }
            )
        }
    }, [])

    const scrollPrev = useCallback(() => {
        if (emblaApi) emblaApi.scrollPrev()
    }, [emblaApi])

    const scrollNext = useCallback(() => {
        if (emblaApi) emblaApi.scrollNext()
    }, [emblaApi])

    return (
        <div ref={containerRef} className="relative">
            <div className="overflow-hidden px-4 -mx-4" ref={emblaRef}>
                <div className="flex -ml-6 py-8">
                    {brands.map((brand, index) => (
                        <div key={index} className="flex-[0_0_100%] md:flex-[0_0_33.33%] min-w-0 pl-6">
                            <div className="h-full relative p-8 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:shadow-2xl hover:bg-white/15 transition-all duration-500 group overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-2 group-hover:translate-x-0">
                                    <ArrowUpRight className="text-white h-6 w-6" />
                                </div>

                                <div className="mb-6 p-3 bg-white/10 rounded-xl w-fit group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                    <brand.icon className="h-8 w-8 text-white" />
                                </div>

                                <h3 className="text-2xl font-light mb-4 text-white">{brand.name}</h3>
                                <p className="text-white/80 leading-relaxed mb-6">
                                    {brand.description}
                                </p>

                                <div className="absolute bottom-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-white/50 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex justify-center gap-4 mt-4">
                <Button
                    variant="outline"
                    size="icon"
                    onClick={scrollPrev}
                    className="rounded-full bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white hover:scale-110 transition-all duration-300"
                >
                    <ArrowLeft className="h-4 w-4" />
                </Button>
                <Button
                    variant="outline"
                    size="icon"
                    onClick={scrollNext}
                    className="rounded-full bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white hover:scale-110 transition-all duration-300"
                >
                    <ArrowRight className="h-4 w-4" />
                </Button>
            </div>
        </div>
    )
}
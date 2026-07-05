"use client"

import React from "react"



import { ScrollReveal } from "@/components/scroll-reveal"
import { ParallaxImage } from "@/components/parallax-image"
import { ParallaxText } from "@/components/parallax-text"
import { ParallaxSection } from "@/components/parallax-section"
import { TextSplitReveal } from "@/components/text-split-reveal"
import { AnimatedCounter } from "@/components/animated-counter"
import { AnimatedButton } from "@/components/animated-button"
import Link from "next/link"
import NextImage from "next/image"
import { BoilerFeedPump } from "@/components/3d-pump/boiler-feed-pump"

export default function Home() {
  return (
    <>
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative h-screen w-full overflow-hidden">
          {/* Background Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/videos/0_3d_Model_Futuristic_3840x2160.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40" />

          <div className="relative z-10 flex h-full items-center px-6 md:px-12">
            <ParallaxText speed={0.15} direction="down">
              <div className="max-w-xl">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight">
                  Powering Industrial
                  <br />
                  Excellence Since 2014
                </h1>
              </div>
            </ParallaxText>
          </div>

          {/* Bottom project card */}
          <div className="absolute bottom-0 left-0 right-0 z-20 mx-4 mb-6 md:mx-12 md:mb-12 flex justify-end">
            <ParallaxText speed={0.1}>
              <div className="bg-black/30 backdrop-blur-md border border-white/20 p-6 md:p-8 max-w-md">
                <h2 className="text-xl md:text-2xl font-light mb-4 text-white">24/7 Emergency Boiler Feed Pump Services</h2>
                <button className="text-sm uppercase tracking-wider text-white hover:text-primary transition-colors flex items-center gap-2">
                  Learn more
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </ParallaxText>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
            <button className="text-white text-sm uppercase tracking-wider hover:opacity-70 transition-opacity">
              Discover Our Services
            </button>
          </div>
        </section>

        {/* Introduction Section */}
        <ParallaxSection speed={0.1}>
          <section className="py-24 px-6 md:px-12 bg-white">
            <div className="max-w-4xl mx-auto">
              <TextSplitReveal
                className="text-4xl md:text-5xl font-light mb-8 text-balance"
                type="words"
                stagger={0.05}
              >
                India's Premier Boiler Feed Pump Specialists
              </TextSplitReveal>
              <ScrollReveal delay={400}>
                <p className="text-xl text-neutral-600 leading-relaxed">
                  Since 2014, Prompt Consultants has been providing exceptional maintenance, consultancy, and emergency services for boiler feed pumps across India. Trusted by Ultra Tech Cement, JSW Steels, and major industries nationwide, we deliver 24/7 expert solutions with a commitment to operational excellence and zero downtime.
                </p>
              </ScrollReveal>
            </div>
          </section>
        </ParallaxSection>

        {/* Services Overview Section */}
        <ParallaxSection speed={0.08}>
          <section className="py-24 px-6 md:px-12 bg-neutral-50">
            <div className="max-w-7xl mx-auto">
              <ParallaxText speed={0.1}>
                <h2 className="text-3xl md:text-4xl font-light mb-16">Our Services</h2>
              </ParallaxText>
              <div className="grid md:grid-cols-3 gap-8">
                <Link href="/services" className="group">
                  <ParallaxImage
                    src="/images/engineer-refinery-inspection-safety.jpg"
                    alt="Maintenance & Repair"
                    className="aspect-[4/3] mb-4"
                    speed={0.25}
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <ParallaxText speed={0.08}>
                    <h3 className="text-2xl font-light mb-2">Maintenance & Repair</h3>
                    <p className="text-neutral-600">24/7 emergency services and preventive maintenance for optimal pump performance</p>
                  </ParallaxText>
                </Link>
                <Link href="/services" className="group">
                  <ParallaxImage
                    src="/images/closeup-view-cylindrical-grinder-industrial-concept.jpg"
                    alt="Spare Parts & Equipment"
                    className="aspect-[4/3] mb-4"
                    speed={0.25}
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <ParallaxText speed={0.08}>
                    <h3 className="text-2xl font-light mb-2">Spare Parts & Equipment</h3>
                    <p className="text-neutral-600">Genuine OEM parts for KSB, Sulzer, and all major boiler feed pump brands</p>
                  </ParallaxText>
                </Link>
                <Link href="/services" className="group">
                  <ParallaxImage
                    src="/images/detail-shot-machinery.jpg"
                    alt="Consultancy & Audits"
                    className="aspect-[4/3] mb-4"
                    speed={0.25}
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <ParallaxText speed={0.08}>
                    <h3 className="text-2xl font-light mb-2">Consultancy & Audits</h3>
                    <p className="text-neutral-600">Energy audits, condition monitoring, and performance optimization solutions</p>
                  </ParallaxText>
                </Link>
              </div>
            </div>
          </section>
        </ParallaxSection>

        {/* 3D Boiler Feed Pump Visualization Section */}
        <section className="relative min-h-screen bg-black overflow-hidden">
          {/* Container for 3D WebGL canvas */}
          <div id="boiler-3d-container" className="absolute inset-0 flex items-center justify-center bg-black">
            <React.Suspense fallback={<div className="text-white">Loading 3D Model...</div>}>
              <BoilerFeedPump />
            </React.Suspense>
          </div>

          {/* Ambient lighting effect */}
          <div className="absolute inset-0 bg-gradient-radial from-blue-900/10 via-transparent to-transparent pointer-events-none" />

          {/* Grid overlay for depth */}
          <div className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '50px 50px'
            }}
          />
        </section>

        {/* Featured Projects Section */}
        <ParallaxSection speed={0.1}>
          <section className="py-24 px-6 md:px-12 bg-white">
            <div className="max-w-7xl mx-auto">
              <ParallaxText speed={0.1}>
                <div className="flex justify-between items-end mb-16">
                  <h2 className="text-3xl md:text-4xl font-light">Trusted By Industry Leaders</h2>
                  <Link
                    href="/clients"
                    className="text-sm uppercase tracking-wider hover:opacity-70 transition-opacity"
                  >
                    View all clients →
                  </Link>
                </div>
              </ParallaxText>
              <div className="grid md:grid-cols-2 gap-8">
                <Link href="/clients" className="group">
                  <ParallaxImage
                    src="/images/agricultural-silos-building-exterior.jpg"
                    alt="Ultra Tech Cement"
                    className="aspect-[3/2] mb-4"
                    speed={0.3}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <ParallaxText speed={0.08}>
                    <div className="text-xs uppercase tracking-wider text-neutral-500 mb-2">
                      Cement Industry
                    </div>
                    <h3 className="text-2xl font-light mb-2">Ultra Tech Cement</h3>
                    <p className="text-neutral-600">Ongoing Partnership Since 2015</p>
                  </ParallaxText>
                </Link>
                <Link href="/clients" className="group">
                  <ParallaxImage
                    src="/images/environmental-pollution-factory-exterior-night.jpg"
                    alt="JSW Steels"
                    className="aspect-[3/2] mb-4"
                    speed={0.3}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <ParallaxText speed={0.08}>
                    <div className="text-xs uppercase tracking-wider text-neutral-500 mb-2">Steel Manufacturing</div>
                    <h3 className="text-2xl font-light mb-2">JSW Steels</h3>
                    <p className="text-neutral-600">24/7 Emergency Support Partner</p>
                  </ParallaxText>
                </Link>
              </div>
            </div>
          </section>
        </ParallaxSection>

        {/* Statistics Section */}
        <ParallaxSection speed={0.12}>
          <section className="py-24 px-6 md:px-12 bg-neutral-900 text-white">
            <ScrollReveal>
              <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-4 gap-12">
                  <ParallaxText speed={0.15} direction="down">
                    <div>
                      <div className="text-5xl md:text-6xl font-light mb-4">
                        <AnimatedCounter end={10} suffix="+" />
                      </div>
                      <p className="text-neutral-400">Years of Excellence</p>
                    </div>
                  </ParallaxText>
                  <ParallaxText speed={0.18} direction="down">
                    <div>
                      <div className="text-5xl md:text-6xl font-light mb-4">24/7</div>
                      <p className="text-neutral-400">Emergency Services Available</p>
                    </div>
                  </ParallaxText>
                  <ParallaxText speed={0.21} direction="down">
                    <div>
                      <div className="text-5xl md:text-6xl font-light mb-4">
                        <AnimatedCounter end={500} suffix="+" />
                      </div>
                      <p className="text-neutral-400">Industrial Clients Served</p>
                    </div>
                  </ParallaxText>
                  <ParallaxText speed={0.24} direction="down">
                    <div>
                      <div className="text-5xl md:text-6xl font-light mb-4">
                        <AnimatedCounter end={100} suffix="%" />
                      </div>
                      <p className="text-neutral-400">Customer Satisfaction Rate</p>
                    </div>
                  </ParallaxText>
                </div>
              </div>
            </ScrollReveal>
          </section>
        </ParallaxSection>

        {/* Sectors Section */}
        <ParallaxSection speed={0.1}>
          <section className="py-24 px-6 md:px-12 bg-white relative z-10">
            <div className="max-w-7xl mx-auto">
              <ParallaxText speed={0.1}>
                <h2 className="text-3xl md:text-4xl font-light mb-16">Industries We Serve</h2>
              </ParallaxText>
              <div className="grid md:grid-cols-4 gap-6">
                <Link href="/clients" className="group relative">
                  <div className="relative aspect-square mb-4 overflow-hidden bg-neutral-100">
                    <ParallaxImage
                      src="/images/arc-welding-steel-construction-site.jpg"
                      alt="Cement Industry"
                      className="w-full h-full"
                      speed={0.28}
                      sizes="(max-width: 640px) 100vw, 25vw"
                    />
                  </div>
                  <ParallaxText speed={0.08}>
                    <h3 className="text-xl font-light">Cement</h3>
                  </ParallaxText>
                </Link>
                <Link href="/clients" className="group relative">
                  <div className="relative aspect-square mb-4 overflow-hidden bg-neutral-100">
                    <ParallaxImage
                      src="/images/view-nuclear-power-plant-with-towers-letting-out-steam-from-process.jpg"
                      alt="Steel Manufacturing"
                      className="w-full h-full"
                      speed={0.28}
                      sizes="(max-width: 640px) 100vw, 25vw"
                    />
                  </div>
                  <ParallaxText speed={0.08}>
                    <h3 className="text-xl font-light">Steel</h3>
                  </ParallaxText>
                </Link>
                <Link href="/clients" className="group relative">
                  <div className="relative aspect-square mb-4 overflow-hidden bg-neutral-100">
                    <ParallaxImage
                      src="/images/agricultural-silos-building-exterior (1).jpg"
                      alt="Power Generation"
                      className="w-full h-full"
                      speed={0.28}
                      sizes="(max-width: 640px) 100vw, 25vw"
                    />
                  </div>
                  <ParallaxText speed={0.08}>
                    <h3 className="text-xl font-light">Power</h3>
                  </ParallaxText>
                </Link>
                <Link href="/clients" className="group relative">
                  <div className="relative aspect-square mb-4 overflow-hidden bg-neutral-100">
                    <ParallaxImage
                      src="/images/detail-shot-machinery.jpg"
                      alt="Chemical Processing"
                      className="w-full h-full"
                      speed={0.28}
                      sizes="(max-width: 640px) 100vw, 25vw"
                    />
                  </div>
                  <ParallaxText speed={0.08}>
                    <h3 className="text-xl font-light">Chemical</h3>
                  </ParallaxText>
                </Link>
              </div>
            </div>
          </section>
        </ParallaxSection >

        {/* Sustainability Section */}
        < ParallaxSection speed={0.1} >
          <section className="py-24 px-6 md:px-12 bg-neutral-50">
            <ScrollReveal>
              <ParallaxText speed={0.12}>
                <div className="max-w-4xl mx-auto text-center">
                  <h2 className="text-3xl md:text-4xl font-light mb-8">Committed to Energy Efficiency</h2>
                  <p className="text-xl text-neutral-600 leading-relaxed mb-8">
                    We help industries optimize pump performance and reduce energy consumption through comprehensive audits, condition monitoring, and preventive maintenance programs. Our solutions minimize downtime while maximizing operational efficiency.
                  </p>
                  <Link
                    href="/services"
                    className="inline-block text-sm uppercase tracking-wider hover:opacity-70 transition-opacity"
                  >
                    Learn about our approach →
                  </Link>
                </div>
              </ParallaxText>
            </ScrollReveal>
          </section>
        </ParallaxSection >

        {/* Team Culture Section */}
        < ParallaxSection speed={0.1} >
          <section className="py-24 px-6 md:px-12 bg-white">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
              <ParallaxText speed={0.12}>
                <div>
                  <h2 className="text-3xl md:text-4xl font-light mb-6">Join Our Team</h2>
                  <p className="text-xl text-neutral-600 leading-relaxed mb-8">
                    At Prompt Consultants, we value expertise, dedication, and continuous learning. Our team of skilled engineers and technicians is committed to delivering exceptional service and building long-term partnerships with India's leading industries.
                  </p>
                  <Link
                    href="/careers"
                    className="inline-block text-sm uppercase tracking-wider hover:opacity-70 transition-opacity"
                  >
                    Explore careers →
                  </Link>
                </div>
              </ParallaxText>
              <ParallaxImage
                src="/images/engineer-refinery-inspection-safety.jpg"
                alt="Prompt Consultants Team"
                className="aspect-[4/3]"
                speed={0.3}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </section>
        </ParallaxSection >

        {/* Latest News Section */}
        < ParallaxSection speed={0.1} >
          <section className="py-24 px-6 md:px-12 bg-neutral-50">
            <div className="max-w-7xl mx-auto">
              <ParallaxText speed={0.1}>
                <div className="flex justify-between items-end mb-16">
                  <h2 className="text-3xl md:text-4xl font-light">Latest Updates</h2>
                  <Link href="/media" className="text-sm uppercase tracking-wider hover:opacity-70 transition-opacity">
                    View all updates →
                  </Link>
                </div>
              </ParallaxText>
              <div className="grid md:grid-cols-3 gap-8">
                <Link href="/media" className="group">
                  <ParallaxImage
                    src="/images/closeup-view-cylindrical-grinder-industrial-concept.jpg"
                    alt="News"
                    className="aspect-[4/3] mb-4"
                    speed={0.28}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <ParallaxText speed={0.08}>
                    <div className="text-xs uppercase tracking-wider text-neutral-500 mb-2">Service Excellence</div>
                    <h3 className="text-xl font-light mb-2">New 24/7 Emergency Response Center Launched</h3>
                    <p className="text-sm text-neutral-600">March 2025</p>
                  </ParallaxText>
                </Link>
                <Link href="/media" className="group">
                  <ParallaxImage
                    src="/images/arc-welding-steel-construction-site.jpg"
                    alt="News"
                    className="aspect-[4/3] mb-4"
                    speed={0.28}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <ParallaxText speed={0.08}>
                    <div className="text-xs uppercase tracking-wider text-neutral-500 mb-2">Industry Partnership</div>
                    <h3 className="text-xl font-light mb-2">
                      Strategic Partnership with Leading OEM Manufacturers
                    </h3>
                    <p className="text-sm text-neutral-600">January 2025</p>
                  </ParallaxText>
                </Link>
                <Link href="/media" className="group">
                  <ParallaxImage
                    src="/images/environmental-pollution-factory-exterior-night.jpg"
                    alt="News"
                    className="aspect-[4/3] mb-4"
                    speed={0.28}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <ParallaxText speed={0.08}>
                    <div className="text-xs uppercase tracking-wider text-neutral-500 mb-2">Company Milestone</div>
                    <h3 className="text-xl font-light mb-2">Celebrating 10 Years of Industrial Excellence</h3>
                    <p className="text-sm text-neutral-600">October 2024</p>
                  </ParallaxText>
                </Link>
              </div>
            </div>
          </section>
        </ParallaxSection >

        {/* CTA Section */}
        < ParallaxSection speed={0.12} >
          <section className="py-24 px-6 md:px-12 bg-neutral-900 text-white">
            <ScrollReveal>
              <ParallaxText speed={0.15}>
                <div className="max-w-4xl mx-auto text-center relative z-10">
                  <h2 className="text-4xl md:text-5xl font-light mb-8 text-balance">
                    Ready to optimize your pump performance?
                  </h2>
                  <p className="text-xl text-neutral-400 mb-12">
                    Get expert consultation for your boiler feed pump systems
                  </p>
                  <AnimatedButton href="/contact-us" variant="fluid">
                    Contact us
                    <span>→</span>
                  </AnimatedButton>
                </div>
              </ParallaxText>
            </ScrollReveal>
          </section>
        </ParallaxSection >
      </main >

    </>
  )
}


import { TestimonialCarousel } from "@/components/testimonial-carousel"
import { ParallaxZoomImage } from "@/components/parallax-zoom-image"
import { ParallaxText } from "@/components/parallax-text"
import { ParallaxSection } from "@/components/parallax-section"
import { ScrollReveal } from "@/components/scroll-reveal"
import { AnimatedButton } from "@/components/animated-button"
import Link from "next/link"

export const metadata = {
  title: "Careers | Join Our Industrial Engineering Team - Prompt Consultants",
  description: "Build your career in India's critical industrial infrastructure. Join our team of pump engineers and technicians working on boiler feed systems for major industrial facilities.",
  keywords: ["careers", "industrial engineering jobs", "pump engineer", "field service technician", "mechanical design engineer", "apprentice technician", "industrial maintenance", "boiler feed pump careers"],
  openGraph: {
    title: "Careers | Join Our Industrial Engineering Team - Prompt Consultants",
    description: "Build your career in India's critical industrial infrastructure. Join our team of pump engineers and technicians working on boiler feed systems for major industrial facilities.",
    type: "website",
  },
}

export default function CareersPage() {
  return (
    <>

      <main>
        {/* Hero Section with Image */}
        <section className="relative h-screen w-full overflow-hidden">
          {/* Background video from public folder: put your file at /1_3d.mp4 (or update the path) */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="videos/1_3d.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40" />

          <div className="relative z-10 flex h-full items-center px-6 md:px-12">
            <ParallaxText speed={0.15} direction="down">
              <div className="max-w-3xl">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-white leading-tight">
                  Build your career in India's critical industrial infrastructure.
                </h1>
              </div>
            </ParallaxText>
          </div>
        </section>

        {/* Culture Section */}
        <ParallaxSection speed={0.1}>
          <section className="py-20 md:py-32 px-6 md:px-12 bg-white">
            <div className="container mx-auto max-w-6xl">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <ScrollReveal>
                  <ParallaxText speed={0.12}>
                    <div>
                      <h2 className="text-3xl md:text-4xl font-light mb-6">The Prompt Consultants Culture</h2>
                      <p className="text-lg leading-relaxed mb-6">
                        By joining us, you'll develop deep technical expertise in boiler feed pump systems,
                        work alongside industry veterans, and make a direct impact on India's largest industrial
                        facilities. We value hands-on problem-solving, rapid response capabilities, and a
                        commitment to zero-downtime excellence.
                      </p>
                      <Link
                        href="/services"
                        className="inline-block text-sm uppercase tracking-wider hover:opacity-70 transition-opacity"
                      >
                        Our Services →
                      </Link>
                    </div>
                  </ParallaxText>
                </ScrollReveal>
                <ScrollReveal delay={200}>
                  <ParallaxZoomImage
                    src="/images/detail-shot-machinery.jpg"
                    alt="Industrial Engineering Culture"
                    className="aspect-video"
                    sizes="(max-width:640px) 100vw, 50vw"
                    loading="lazy"
                  />
                </ScrollReveal>
              </div>
            </div>
          </section>
        </ParallaxSection>

        {/* Values Section */}
        <ParallaxSection speed={0.12}>
          <section className="py-20 md:py-32 px-6 md:px-12 bg-primary text-white">
            <div className="container mx-auto max-w-6xl">
              <ParallaxText speed={0.15}>
                <h2 className="text-3xl md:text-4xl font-light mb-16">
                  The values that drive our mission.
                </h2>
              </ParallaxText>

              <div className="grid md:grid-cols-3 gap-12">
                <ParallaxText speed={0.08}>
                  <div>
                    <h3 className="text-2xl font-light mb-4">Rapid Response</h3>
                    <p className="leading-relaxed opacity-90">
                      We empower our engineers to make critical decisions in emergency situations, fostering
                      a culture of ownership and accountability in high-pressure environments.
                    </p>
                  </div>
                </ParallaxText>

                <ParallaxText speed={0.08}>
                  <div>
                    <h3 className="text-2xl font-light mb-4">Technical Excellence</h3>
                    <p className="leading-relaxed opacity-90">
                      Continuous learning is at our core. We invest in certifications, OEM training programs,
                      and hands-on experience with cutting-edge pump technologies.
                    </p>
                  </div>
                </ParallaxText>

                <ParallaxText speed={0.08}>
                  <div>
                    <h3 className="text-2xl font-light mb-4">Client Commitment</h3>
                    <p className="leading-relaxed opacity-90">
                      We measure success by operational uptime, client trust, and long-term partnerships with
                      India's leading industries. Your work directly impacts industrial productivity.
                    </p>
                  </div>
                </ParallaxText>
              </div>
            </div>
          </section>
        </ParallaxSection>

        {/* Learn and Grow Section */}
        <ParallaxSection speed={0.1}>
          <section className="py-20 md:py-32 px-6 md:px-12 bg-white">
            <div className="container mx-auto max-w-6xl">
              <ParallaxText speed={0.12}>
                <h2 className="text-3xl md:text-4xl font-light mb-8">
                  Learn from industry veterans with 30+ years of experience.
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
                  Our team works on critical infrastructure for Ultra Tech Cement, JSW Steels, Tata Steel, and
                  NTPC. You'll gain exposure to the most demanding industrial environments in India, working
                  alongside founder Mr. Ganesh Ingle and senior engineers who've solved every pump challenge
                  imaginable. We cultivate technical leadership and provide the tools for career growth in
                  industrial engineering.
                </p>
              </ParallaxText>
            </div>
          </section>
        </ParallaxSection>

        {/* Why Work With Us Section */}
        <ParallaxSection speed={0.1}>
          <section className="py-20 md:py-32 px-6 md:px-12 bg-[#57a233] text-white">
            <div className="container mx-auto max-w-6xl">
              <ParallaxText speed={0.12}>
                <h2 className="text-3xl md:text-4xl font-light mb-16">Why work with us?</h2>
              </ParallaxText>

              <div className="grid md:grid-cols-2 gap-12">
                <ParallaxText speed={0.08}>
                  <div>
                    <div className="text-4xl font-light mb-4">1.</div>
                    <h3 className="text-2xl font-light mb-4">Hands-On Technical Experience</h3>
                    <p className="leading-relaxed text-white">
                      Work directly on boiler feed pumps for India's largest cement, steel, and power plants.
                      Gain certifications from KSB, Sulzer, and other leading OEMs through sponsored training
                      programs.
                    </p>
                  </div>
                </ParallaxText>

                <ParallaxText speed={0.08}>
                  <div>
                    <div className="text-4xl font-light mb-4">2.</div>
                    <h3 className="text-2xl font-light mb-4">Competitive Compensation & Benefits</h3>
                    <p className="leading-relaxed text-white">
                      Industry-leading salaries, performance bonuses, health insurance from day one, and
                      emergency allowances for 24/7 response team members. We recognize and reward technical
                      expertise.
                    </p>
                  </div>
                </ParallaxText>

                <ParallaxText speed={0.08}>
                  <div>
                    <div className="text-4xl font-light mb-4">3.</div>
                    <h3 className="text-2xl font-light mb-4">Career Advancement Opportunities</h3>
                    <p className="leading-relaxed text-white">
                      Clear progression from Junior Technician → Senior Engineer → Team Lead → Project Manager.
                      We promote from within and invest in leadership development for high performers.
                    </p>
                  </div>
                </ParallaxText>

                <ParallaxText speed={0.08}>
                  <div>
                    <div className="text-4xl font-light mb-4">4.</div>
                    <h3 className="text-2xl font-light mb-4">Work-Life Balance</h3>
                    <p className="leading-relaxed text-white">
                      While we operate 24/7, we ensure fair rotation schedules, compensatory time off for
                      emergency callouts, and support for continuing education. Your well-being matters.
                    </p>
                  </div>
                </ParallaxText>
              </div>
            </div>
          </section>
        </ParallaxSection>

        {/* Testimonials Section */}
        <ParallaxSection speed={0.1}>
          <section className="py-20 md:py-32 px-6 md:px-12 bg-white">
            <div className="container mx-auto max-w-6xl">
              <TestimonialCarousel />
            </div>
          </section>
        </ParallaxSection>

        <div className="bg-[#57a233]">
          {/* Job Openings Section */}
          <ParallaxSection speed={0.12}>
            <section className="py-20 md:py-32 px-6 md:px-12 bg-primary text-white">
              <div className="container mx-auto max-w-6xl">
                <ParallaxText speed={0.15}>
                  <h2 className="text-3xl md:text-4xl font-light mb-12">Current Openings</h2>
                </ParallaxText>

                <div className="space-y-6">
                  <ParallaxText speed={0.08}>
                    <div className="border-b border-white/20 pb-6">
                      <h3 className="text-2xl font-light mb-3">Senior Pump Engineer</h3>
                      <p className="opacity-90 mb-4 leading-relaxed">
                        Lead technical troubleshooting and maintenance for boiler feed pump installations at major
                        industrial clients. 5+ years experience with KSB/Sulzer pumps required. Based in Pune with
                        travel to client sites.
                      </p>
                      <a
                        href="mailto:careers@promptconsultants.in?subject=Application: Senior Pump Engineer"
                        className="text-sm uppercase tracking-wider hover:opacity-70 transition-opacity"
                      >
                        Apply Now →
                      </a>
                    </div>
                  </ParallaxText>

                  <ParallaxText speed={0.08}>
                    <div className="border-b border-white/20 pb-6">
                      <h3 className="text-2xl font-light mb-3">Field Service Technician</h3>
                      <p className="opacity-90 mb-4 leading-relaxed">
                        Join our 24/7 emergency response team. Perform on-site repairs, preventive maintenance,
                        and installations. ITI Diploma in Mechanical/Electrical Engineering. Willingness to travel
                        across Maharashtra and Gujarat.
                      </p>
                      <a
                        href="mailto:careers@promptconsultants.in?subject=Application: Field Service Technician"
                        className="text-sm uppercase tracking-wider hover:opacity-70 transition-opacity"
                      >
                        Apply Now →
                      </a>
                    </div>
                  </ParallaxText>

                  <ParallaxText speed={0.08}>
                    <div className="border-b border-white/20 pb-6">
                      <h3 className="text-2xl font-light mb-3">Mechanical Design Engineer</h3>
                      <p className="opacity-90 mb-4 leading-relaxed">
                        Design custom pump solutions and system modifications using AutoCAD and SolidWorks. Work
                        with procurement team on OEM parts sourcing. B.E. Mechanical Engineering with 2-4 years
                        experience in rotating equipment.
                      </p>
                      <a
                        href="mailto:careers@promptconsultants.in?subject=Application: Mechanical Design Engineer"
                        className="text-sm uppercase tracking-wider hover:opacity-70 transition-opacity"
                      >
                        Apply Now →
                      </a>
                    </div>
                  </ParallaxText>

                  <ParallaxText speed={0.08}>
                    <div className="pb-6">
                      <h3 className="text-2xl font-light mb-3">Apprentice Technician (ITI)</h3>
                      <p className="opacity-90 mb-4 leading-relaxed">
                        1-year paid apprenticeship program for recent ITI graduates (Fitter/Machinist/Turner).
                        Hands-on training in pump maintenance, repair, and installation. Potential for full-time
                        employment upon completion.
                      </p>
                      <a
                        href="mailto:careers@promptconsultants.in?subject=Application: Apprentice Technician"
                        className="text-sm uppercase tracking-wider hover:opacity-70 transition-opacity"
                      >
                        Apply Now →
                      </a>
                    </div>
                  </ParallaxText>
                </div>
              </div>
            </section>
          </ParallaxSection>

          {/* CTA Section */}
          <ParallaxSection speed={0.1}>
            <section className="py-20 md:py-32 px-6 md:px-12 bg-[#57a233] text-center text-white">
              <div className="container mx-auto max-w-4xl">
                <ScrollReveal>
                  <h2 className="text-3xl md:text-4xl font-light mb-8">Don't see the right fit?</h2>
                  <p className="text-lg text-white mb-8">
                    We're always looking for talented engineers and technicians. Send us your resume and we'll
                    keep you in mind for future opportunities.
                  </p>
                  <AnimatedButton href="mailto:careers@promptconsultants.in" variant="fluid">
                    Send Your Resume
                  </AnimatedButton>
                </ScrollReveal>
              </div>
            </section>
          </ParallaxSection>
        </div>
      </main>

    </>
  )
}

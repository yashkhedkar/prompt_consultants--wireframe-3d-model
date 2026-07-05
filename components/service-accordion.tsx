"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const services = [
  {
    title: "Pre-Development",
    content:
      "We provide strategic guidance from the earliest stages of your project, helping you evaluate feasibility, optimize site potential, and make informed decisions that align with your business objectives and budget constraints.",
  },
  {
    title: "Architecture",
    content:
      "Our architectural services encompass concept development, design documentation, and construction administration. We create innovative solutions that balance aesthetic vision with functional requirements, sustainability goals, and regulatory compliance.",
  },
  {
    title: "Interior Design",
    content:
      "We craft interior environments that enhance user experience and reflect brand identity. Our interior design services include space planning, material selection, furniture specification, and detailed coordination to ensure seamless execution.",
  },
  {
    title: "Project Management",
    content:
      "Our project management expertise ensures your project stays on schedule and within budget. We coordinate all stakeholders, manage risks, and maintain quality standards throughout the entire development process.",
  },
  {
    title: "Sustainability Consulting",
    content:
      "We integrate sustainable design principles into every project, helping you achieve environmental certifications, reduce operational costs, and create healthier spaces for occupants while minimizing environmental impact.",
  },
]

export function ServiceAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="space-y-4">
      {services.map((service, index) => (
        <div key={index} className="border-b border-border">
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full flex items-center justify-between py-6 text-left hover:opacity-70 transition-opacity"
          >
            <span className="text-xl md:text-2xl font-light">{service.title}</span>
            {openIndex === index ? (
              <Minus className="h-6 w-6 flex-shrink-0" />
            ) : (
              <Plus className="h-6 w-6 flex-shrink-0" />
            )}
          </button>
          {openIndex === index && (
            <div className="pb-6 pr-12">
              <p className="text-muted-foreground leading-relaxed">{service.content}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

"use client"

import { useState } from "react"

const timelineData = [
  {
    year: "2024",
    title: "Celebrating 10 Years of Excellence",
    subtitle: "A decade of industrial leadership",
    description:
      "Prompt Consultants marks 10 years of delivering world-class boiler feed pump solutions. The company has grown from a startup to serving 50+ major industrial clients including Ultra Tech Cement, JSW Steels, and NTPC, with a 98% client retention rate.",
  },
  {
    year: "2022",
    title: "Nationwide Expansion",
    subtitle: "Service coverage across India",
    description:
      "The company expands service coverage to Northern and Southern India, establishing rapid-response capabilities in Delhi NCR, Karnataka, and Tamil Nadu. Strategic partnerships with leading OEMs KSB, Sulzer, and Weir strengthen our spare parts supply chain.",
  },
  {
    year: "2018",
    title: "24/7 Emergency Response Center",
    subtitle: "Round-the-clock industrial support",
    description:
      "Launch of dedicated 24/7 emergency response center with specialized teams for cement, steel, and power sectors. Average response time reduced to under 2 hours for critical breakdowns across Western India.",
  },
  {
    year: "2016",
    title: "Major Client Partnerships",
    subtitle: "Trusted by industry leaders",
    description:
      "Secured long-term maintenance contracts with JSW Steels and Tata Steel. Expanded team to include certified engineers trained by international OEMs. Total installations cross 100+ boiler feed pump systems.",
  },
  {
    year: "2014",
    title: "Foundation of Prompt Consultants",
    subtitle: "Built on 30+ years of expertise",
    description:
      "Mr. Ganesh Ingle, with over three decades of experience in industrial pump systems, founded Prompt Consultants in Pune. The company's mission: deliver zero-downtime solutions for India's critical industrial infrastructure through technical excellence and rapid response.",
  },
]

export function Timeline() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="space-y-8">
      {/* Year selector */}
      <div className="flex flex-wrap gap-4 mb-12">
        {timelineData.map((item, index) => (
          <button
            key={item.year}
            onClick={() => setActiveIndex(index)}
            className={`text-2xl md:text-3xl font-light transition-opacity ${
              activeIndex === index ? "opacity-100" : "opacity-40 hover:opacity-70"
            }`}
          >
            {item.year}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="max-w-3xl">
        <h3 className="text-2xl md:text-3xl font-light mb-2">{timelineData[activeIndex].title}</h3>
        <p className="text-xl font-semibold mb-4">{timelineData[activeIndex].subtitle}</p>
        <p className="text-lg leading-relaxed opacity-90">{timelineData[activeIndex].description}</p>
      </div>
    </div>
  )
}

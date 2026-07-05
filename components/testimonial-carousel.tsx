"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    quote:
      "Joining Prompt Consultants was the best career decision I made. Working on critical pump systems for India's largest industries gives me immense pride. The hands-on training and mentorship from senior engineers have accelerated my technical growth beyond what I imagined possible.",
    name: "Rajesh Kumar",
    role: "Senior Field Engineer",
  },
  {
    quote:
      "At Prompt Consultants, I've gained certifications from KSB and Sulzer, worked on emergency repairs at major steel plants, and contributed to energy audits that saved clients crores. The 24/7 nature is demanding, but the compensation and career growth make it worthwhile.",
    name: "Priya Deshmukh",
    role: "Pump Maintenance Specialist",
  },
  {
    quote:
      "I started as an ITI apprentice and was absorbed as a full-time technician within a year. The company invested in my skill development, sent me for advanced training, and now I'm part of the emergency response team. This is a place that values hard work and technical excellence.",
    name: "Amit Patil",
    role: "Emergency Response Technician",
  },
  {
    quote:
      "Working at Prompt Consultants means solving real industrial challenges every day. From troubleshooting pump failures at cement plants to designing custom solutions, the work is diverse and technically rewarding. The team culture is supportive and everyone shares knowledge freely.",
    name: "Sneha Joshi",
    role: "Mechanical Design Engineer",
  },
]

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <blockquote className="text-xl md:text-2xl font-light leading-relaxed mb-6">
          "{testimonials[currentIndex].quote}"
        </blockquote>
        <footer>
          <cite className="not-italic font-semibold">{testimonials[currentIndex].name}</cite>
          <br />
          <span className="text-muted-foreground">{testimonials[currentIndex].role}</span>
        </footer>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={goToPrevious} className="rounded-full bg-transparent">
          <ChevronLeft className="h-5 w-5" />
          <span className="sr-only">Previous testimonial</span>
        </Button>

        <div className="flex gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        <Button variant="outline" size="icon" onClick={goToNext} className="rounded-full bg-transparent">
          <ChevronRight className="h-5 w-5" />
          <span className="sr-only">Next testimonial</span>
        </Button>
      </div>
    </div>
  )
}

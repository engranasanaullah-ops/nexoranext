"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Homeowner",
    location: "Mumbai",
    content: "Nexora transformed our 3BHK apartment into a stunning contemporary space. Their attention to detail and understanding of our lifestyle was exceptional. The false ceiling work and custom furniture exceeded our expectations.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Rahul Mehta",
    role: "Restaurant Owner",
    location: "Pune",
    content: "Working with Nexora on our cafe was the best decision we made. They created an Instagram-worthy space that perfectly captures our brand essence. Our footfall has increased significantly since the renovation.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Anjali Patel",
    role: "CEO, Tech Startup",
    location: "Bangalore",
    content: "Nexora designed our new office space with both functionality and aesthetics in mind. The open layout, natural lighting concepts, and collaborative spaces have boosted our team&apos;s productivity and morale.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="bg-foreground py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs uppercase tracking-widest text-accent">
              Testimonials
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-background sm:text-4xl lg:text-5xl">
              <span className="text-balance">What Our Clients Say</span>
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-background/70">
              Our success is measured by the satisfaction of our clients. Here&apos;s 
              what they have to say about their experience working with Nexora.
            </p>

            {/* Navigation */}
            <div className="mt-8 flex items-center gap-4">
              <button
                onClick={prev}
                className="flex h-12 w-12 items-center justify-center border border-background/20 text-background transition-colors hover:border-accent hover:bg-accent hover:text-foreground"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                className="flex h-12 w-12 items-center justify-center border border-background/20 text-background transition-colors hover:border-accent hover:bg-accent hover:text-foreground"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <span className="ml-4 text-sm text-background/50">
                {currentIndex + 1} / {testimonials.length}
              </span>
            </div>
          </motion.div>

          {/* Right Content - Testimonial Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -left-4 -top-4 text-accent/20">
              <Quote className="h-24 w-24" />
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="relative bg-background/5 p-8 backdrop-blur-sm sm:p-10"
              >
                <p className="text-lg leading-relaxed text-background/90 sm:text-xl">
                  &ldquo;{testimonials[currentIndex].content}&rdquo;
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div
                    className="h-14 w-14 rounded-full bg-cover bg-center"
                    style={{
                      backgroundImage: `url('${testimonials[currentIndex].image}')`,
                    }}
                  />
                  <div>
                    <div className="font-semibold text-background">
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-sm text-background/60">
                      {testimonials[currentIndex].role}, {testimonials[currentIndex].location}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Home, Building2, Coffee, Lightbulb, Palette, Sofa } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Residential Interiors",
    description: "Transform your home into a sanctuary with our bespoke residential design solutions tailored to your lifestyle.",
    href: "/services#residential",
  },
  {
    icon: Building2,
    title: "Commercial Renovation",
    description: "Create inspiring workspaces that boost productivity and reflect your brand identity with modern design.",
    href: "/services#commercial",
  },
  {
    icon: Coffee,
    title: "Cafe & Restaurant Design",
    description: "Design Instagram-worthy cafes and restaurants with unique ambiance, smart layouts, and stunning aesthetics.",
    href: "/services#cafe",
  },
  {
    icon: Lightbulb,
    title: "Lighting Concepts",
    description: "Illuminate your spaces with strategic lighting design that enhances mood and architectural features.",
    href: "/services#lighting",
  },
  {
    icon: Palette,
    title: "Wall & Ceiling Finishes",
    description: "Elevate your interiors with premium false ceilings, decorative wall panels, and artistic textures.",
    href: "/services#finishes",
  },
  {
    icon: Sofa,
    title: "Custom Furniture",
    description: "Commission bespoke furniture pieces designed to fit your space perfectly and reflect your personal style.",
    href: "/services#furniture",
  },
]

export function ServicesPreview() {
  return (
    <section className="bg-secondary py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs uppercase tracking-widest text-accent">
            What We Offer
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            <span className="text-balance">Complete Interior Solutions</span>
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            From concept to completion, we provide comprehensive interior design and 
            renovation services that transform your vision into reality.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                href={service.href}
                className="group block h-full bg-background p-8 transition-all hover:shadow-lg"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center bg-accent/10 transition-colors group-hover:bg-accent">
                  <service.icon className="h-6 w-6 text-accent transition-colors group-hover:text-foreground" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors group-hover:text-foreground">
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-sm bg-foreground px-8 py-4 text-sm font-medium uppercase tracking-wider text-background transition-colors hover:bg-accent hover:text-foreground"
          >
            View All Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

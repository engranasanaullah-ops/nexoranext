"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

const categories = [
  "All",
  "Residential",
  "Commercial",
  "Cafe & Restaurant",
  "Hospitality",
]

const projects = [
  {
    id: 1,
    title: "Modern Luxury Villa",
    category: "Residential",
    location: "Mumbai, Maharashtra",
    area: "4,500 sq ft",
    year: "2024",
    description: "A contemporary villa featuring open-plan living, premium finishes, and seamless indoor-outdoor flow.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2074&auto=format&fit=crop",
    href: "/projects/modern-luxury-villa",
  },
  {
    id: 2,
    title: "Artisan Coffee House",
    category: "Cafe & Restaurant",
    location: "Pune, Maharashtra",
    area: "1,800 sq ft",
    year: "2024",
    description: "An Instagram-worthy cafe with industrial-chic aesthetics, custom lighting, and cozy seating arrangements.",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop",
    href: "/projects/artisan-coffee-house",
  },
  {
    id: 3,
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Bangalore, Karnataka",
    area: "12,000 sq ft",
    year: "2023",
    description: "A dynamic corporate space designed for collaboration, featuring flexible workstations and inspiring breakout areas.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    href: "/projects/corporate-headquarters",
  },
  {
    id: 4,
    title: "Boutique Restaurant",
    category: "Cafe & Restaurant",
    location: "Delhi, NCR",
    area: "3,200 sq ft",
    year: "2024",
    description: "An elegant fine-dining restaurant with sophisticated ambiance, custom furniture, and dramatic lighting.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop",
    href: "/projects/boutique-restaurant",
  },
  {
    id: 5,
    title: "Minimalist Apartment",
    category: "Residential",
    location: "Mumbai, Maharashtra",
    area: "2,100 sq ft",
    year: "2023",
    description: "A serene urban apartment emphasizing clean lines, natural materials, and functional elegance.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
    href: "/projects/minimalist-apartment",
  },
  {
    id: 6,
    title: "Boutique Hotel Lobby",
    category: "Hospitality",
    location: "Goa",
    area: "5,500 sq ft",
    year: "2024",
    description: "A welcoming hotel lobby that blends coastal charm with luxury, featuring custom art and local craftsmanship.",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop",
    href: "/projects/boutique-hotel-lobby",
  },
  {
    id: 7,
    title: "Tech Startup Office",
    category: "Commercial",
    location: "Hyderabad, Telangana",
    area: "8,000 sq ft",
    year: "2023",
    description: "A vibrant workspace for a growing tech company, featuring collaborative zones and quiet focus areas.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop",
    href: "/projects/tech-startup-office",
  },
  {
    id: 8,
    title: "Rooftop Lounge Bar",
    category: "Cafe & Restaurant",
    location: "Mumbai, Maharashtra",
    area: "2,500 sq ft",
    year: "2024",
    description: "A sophisticated rooftop bar with panoramic city views, mood lighting, and luxurious seating.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=2069&auto=format&fit=crop",
    href: "/projects/rooftop-lounge-bar",
  },
  {
    id: 9,
    title: "Contemporary Penthouse",
    category: "Residential",
    location: "Chennai, Tamil Nadu",
    area: "6,000 sq ft",
    year: "2024",
    description: "A stunning penthouse with floor-to-ceiling windows, premium finishes, and custom art installations.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
    href: "/projects/contemporary-penthouse",
  },
]

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((project) => project.category === activeCategory)

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative bg-foreground pt-32 pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mx-auto max-w-3xl text-center"
            >
              <span className="text-xs uppercase tracking-widest text-accent">
                Our Portfolio
              </span>
              <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-background sm:text-5xl lg:text-6xl">
                <span className="text-balance">Featured Projects</span>
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-background/70">
                Explore our collection of completed projects showcasing our expertise 
                in residential, commercial, and hospitality interior design.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filter & Projects Grid */}
        <section className="bg-background py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Category Filter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-12 flex flex-wrap justify-center gap-4"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-3 text-sm font-medium uppercase tracking-wider transition-all ${
                    activeCategory === category
                      ? "bg-foreground text-background"
                      : "bg-secondary text-foreground hover:bg-foreground hover:text-background"
                  }`}
                >
                  {category}
                </button>
              ))}
            </motion.div>

            {/* Projects Grid */}
            <motion.div
              layout
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <Link href={project.href} className="group block">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <motion.div
                          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                          style={{ backgroundImage: `url('${project.image}')` }}
                        />
                        <div className="absolute inset-0 bg-foreground/30 transition-all group-hover:bg-foreground/50" />
                        
                        {/* Category Badge */}
                        <div className="absolute left-4 top-4">
                          <span className="inline-block bg-accent px-3 py-1 text-xs font-medium uppercase tracking-wider text-foreground">
                            {project.category}
                          </span>
                        </div>

                        {/* Arrow */}
                        <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-background opacity-0 transition-opacity group-hover:opacity-100">
                          <ArrowUpRight className="h-5 w-5 text-foreground" />
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="mt-4">
                        <h3 className="text-xl font-semibold text-foreground group-hover:text-accent">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {project.location}
                        </p>
                        <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{project.area}</span>
                          <span>|</span>
                          <span>{project.year}</span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-accent py-24">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                <span className="text-balance">Have a Project in Mind?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-foreground/80">
                Let&apos;s discuss how we can transform your space. Contact us for a 
                free consultation.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 bg-foreground px-8 py-4 text-sm font-medium uppercase tracking-wider text-background transition-colors hover:bg-foreground/90"
              >
                Start Your Project
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

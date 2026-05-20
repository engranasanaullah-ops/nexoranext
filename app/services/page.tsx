"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { 
  Home, 
  Building2, 
  Coffee, 
  Lightbulb, 
  Palette, 
  Sofa, 
  Layers, 
  PaintBucket,
  Ruler,
  ArrowRight,
  CheckCircle2
} from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"

const services = [
  {
    id: "residential",
    icon: Home,
    title: "Residential Interior Design",
    description: "Transform your home into a personalized sanctuary that reflects your lifestyle and personality. From living rooms to bedrooms, kitchens to bathrooms, we create cohesive, beautiful spaces.",
    features: [
      "Complete home renovation",
      "Living room & bedroom design",
      "Kitchen & bathroom remodeling",
      "Space optimization",
      "Color consultation",
      "Material selection",
    ],
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2074&auto=format&fit=crop",
  },
  {
    id: "commercial",
    icon: Building2,
    title: "Commercial Renovation",
    description: "Create inspiring workspaces that boost productivity and reflect your brand identity. We design offices, retail spaces, and corporate environments that make a lasting impression.",
    features: [
      "Office space planning",
      "Retail store design",
      "Corporate interiors",
      "Reception & lobby design",
      "Conference room setup",
      "Ergonomic furniture solutions",
    ],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
  },
  {
    id: "cafe",
    icon: Coffee,
    title: "Cafe & Restaurant Design",
    description: "Design Instagram-worthy cafes and restaurants with unique ambiance, smart layouts, and stunning aesthetics that attract customers and enhance dining experiences.",
    features: [
      "Theme conceptualization",
      "Counter & bar design",
      "Seating layout optimization",
      "Ambient lighting design",
      "Kitchen workflow planning",
      "Instagram-worthy corners",
    ],
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop",
  },
  {
    id: "finishes",
    icon: Layers,
    title: "False Ceiling & Wall Finishes",
    description: "Elevate your interiors with premium false ceilings, decorative wall panels, and artistic textures that add depth, character, and acoustic benefits to any space.",
    features: [
      "POP & gypsum ceilings",
      "Wooden panel ceilings",
      "Stretch ceilings",
      "3D wall panels",
      "Texture paint finishes",
      "Acoustic treatments",
    ],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
  },
  {
    id: "lighting",
    icon: Lightbulb,
    title: "Lighting Design",
    description: "Illuminate your spaces with strategic lighting design that enhances mood, highlights architectural features, and creates the perfect ambiance for every occasion.",
    features: [
      "Ambient lighting design",
      "Task & accent lighting",
      "Smart lighting solutions",
      "Chandelier selection",
      "LED strip integration",
      "Natural light optimization",
    ],
    image: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?q=80&w=1887&auto=format&fit=crop",
  },
  {
    id: "flooring",
    icon: Ruler,
    title: "Flooring Solutions",
    description: "Choose from a wide range of premium flooring options including hardwood, laminate, tiles, and marble that complement your interior design vision.",
    features: [
      "Hardwood flooring",
      "Italian marble installation",
      "Vitrified tiles",
      "Laminate flooring",
      "Carpet solutions",
      "Epoxy flooring",
    ],
    image: "https://images.unsplash.com/photo-1600573472591-ee6c8e695481?q=80&w=1964&auto=format&fit=crop",
  },
  {
    id: "furniture",
    icon: Sofa,
    title: "Custom Furniture",
    description: "Commission bespoke furniture pieces designed specifically for your space, crafted with premium materials and expert craftsmanship.",
    features: [
      "Custom sofas & seating",
      "Modular kitchen cabinets",
      "Wardrobes & storage units",
      "Dining tables & chairs",
      "Office furniture",
      "Outdoor furniture",
    ],
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "paint",
    icon: PaintBucket,
    title: "Paint & Texture Work",
    description: "Add personality to your walls with our expert paint and texture services, from elegant finishes to artistic murals and decorative techniques.",
    features: [
      "Premium wall paints",
      "Decorative textures",
      "Wall murals & art",
      "Venetian plaster",
      "Metallic finishes",
      "Exterior painting",
    ],
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop",
  },
]

const process = [
  {
    step: "01",
    title: "Consultation",
    description: "We begin with an in-depth discussion to understand your vision, requirements, budget, and timeline.",
  },
  {
    step: "02",
    title: "Design Concept",
    description: "Our designers create detailed concepts including mood boards, 3D visualizations, and material selections.",
  },
  {
    step: "03",
    title: "Refinement",
    description: "We collaborate with you to refine the design until it perfectly matches your expectations.",
  },
  {
    step: "04",
    title: "Execution",
    description: "Our skilled craftsmen bring the design to life with meticulous attention to detail and quality.",
  },
  {
    step: "05",
    title: "Handover",
    description: "We conduct a thorough walkthrough and hand over your transformed space, ready to enjoy.",
  },
]

export default function ServicesPage() {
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
                Our Services
              </span>
              <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-background sm:text-5xl lg:text-6xl">
                <span className="text-balance">Complete Interior Solutions</span>
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-background/70">
                From concept to completion, we provide comprehensive interior design and 
                renovation services that transform your vision into stunning reality.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="bg-background py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-24">
              {services.map((service, index) => (
                <motion.div
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
                    index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                  }`}
                >
                  {/* Image */}
                  <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                    <div 
                      className="aspect-[4/3] bg-cover bg-center"
                      style={{ backgroundImage: `url('${service.image}')` }}
                    />
                  </div>

                  {/* Content */}
                  <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                    <div className="flex h-14 w-14 items-center justify-center bg-accent">
                      <service.icon className="h-6 w-6 text-foreground" />
                    </div>
                    <h2 className="mt-6 text-2xl font-bold text-foreground sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    <ul className="mt-6 grid grid-cols-2 gap-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-accent" />
                          <span className="text-sm text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      asChild
                      className="mt-8 bg-foreground text-background hover:bg-accent hover:text-foreground"
                    >
                      <Link href="/contact">
                        Get a Quote
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Process */}
        <section className="bg-secondary py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mx-auto max-w-2xl text-center"
            >
              <span className="text-xs uppercase tracking-widest text-accent">
                How We Work
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
                <span className="text-balance">Our Design Process</span>
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                A structured approach that ensures exceptional results and a seamless 
                experience from start to finish.
              </p>
            </motion.div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {process.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative bg-background p-6"
                >
                  <div className="mb-4 text-4xl font-bold text-accent/20">
                    {item.step}
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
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
                <span className="text-balance">Ready to Start Your Project?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-foreground/80">
                Contact us today for a free consultation and let&apos;s bring your 
                interior vision to life.
              </p>
              <Button
                asChild
                size="lg"
                className="mt-8 bg-foreground text-background hover:bg-foreground/90"
              >
                <Link href="/contact">
                  Request Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

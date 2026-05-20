"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export function AboutPreview() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div 
                className="aspect-[4/5] bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop')`,
                }}
              />
              <div 
                className="aspect-square bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=1992&auto=format&fit=crop')`,
                }}
              />
            </div>
            <div className="mt-8 space-y-4">
              <div 
                className="aspect-square bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1932&auto=format&fit=crop')`,
                }}
              />
              <div 
                className="aspect-[4/5] bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop')`,
                }}
              />
            </div>
            {/* Accent Box */}
            <div className="absolute -bottom-4 -left-4 flex h-24 w-24 items-center justify-center bg-accent p-4 text-center">
              <div>
                <div className="text-2xl font-bold text-foreground">15+</div>
                <div className="text-[10px] uppercase tracking-wider text-foreground/70">
                  Years
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs uppercase tracking-widest text-accent">
              About Nexora
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              <span className="text-balance">Crafting Exceptional Spaces Since 2016</span>
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              Nexora Interior and Build Solutions is a premier interior design and 
              renovation company dedicated to transforming ordinary spaces into 
              extraordinary environments. We specialize in creating elegant, functional, 
              and visually stunning interiors for residential, commercial, and hospitality 
              projects.
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Our team of experienced designers and craftsmen work collaboratively with 
              clients to understand their vision and deliver spaces that exceed 
              expectations through innovative concepts, premium materials, and 
              meticulous attention to detail.
            </p>

            {/* Features */}
            <div className="mt-8 grid grid-cols-2 gap-6">
              {[
                "Premium Quality Materials",
                "Innovative Design Concepts",
                "Expert Craftsmanship",
                "Timely Project Delivery",
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="h-2 w-2 bg-accent" />
                  <span className="text-sm font-medium text-foreground">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="mt-10 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-foreground transition-colors hover:text-accent"
            >
              Discover Our Story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

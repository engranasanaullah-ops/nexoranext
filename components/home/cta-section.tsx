"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-accent py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute left-0 top-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground" />
        <div className="absolute bottom-0 right-0 h-96 w-96 translate-x-1/2 translate-y-1/2 rounded-full border border-foreground" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              <span className="text-balance">Ready to Transform Your Space?</span>
            </h2>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-foreground/80">
              Let&apos;s discuss your project and bring your vision to life. Schedule a 
              free consultation with our design experts today.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              asChild
              size="lg"
              className="bg-foreground px-8 text-background hover:bg-foreground/90"
            >
              <Link href="/contact">
                Request Free Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-foreground/30 bg-transparent px-8 text-foreground hover:border-foreground hover:bg-foreground hover:text-background"
            >
              <a href="tel:+919876543210">
                <Phone className="mr-2 h-4 w-4" />
                +91 98765 43210
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex items-center justify-center gap-2 text-sm text-foreground/70"
          >
            <Mail className="h-4 w-4" />
            <span>Or email us at</span>
            <a
              href="mailto:hello@nexora.com"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              hello@nexora.com
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

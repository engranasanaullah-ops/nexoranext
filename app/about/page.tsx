"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Award, Users, Target, Heart } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We pursue perfection in every project, using premium materials and meticulous craftsmanship.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work closely with our clients, turning their visions into beautifully designed realities.",
  },
  {
    icon: Target,
    title: "Innovation",
    description: "We stay ahead of design trends, bringing fresh and creative solutions to every space.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Our love for design drives us to create spaces that inspire and transform lives.",
  },
]

const team = [
  {
    name: "Engr. Rana Sana Ullah",
    role: "Founder & Principal Designer",
    image: "/images/rana.jpeg",
    bio: "With over 3 years of experience, Engineer Sanaullah leads Nexora with a vision for creating transformative spaces.",
  },
  {
    name: "Muhammad Muzammil",
    role: "General Manager",
    image: "/images/muzamil.jpeg",
    bio: "Muhammad Muzammil brings a unique aesthetic sensibility and manages our residential design projects.",
  },
  // {
  //   name: "Rahul Kumar",
  //   role: "Commercial Design Lead",
  //   image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop",
  //   bio: "Rahul specializes in creating inspiring commercial spaces that boost productivity and brand identity.",
  // },
  // {
  //   name: "Ananya Patel",
  //   role: "Hospitality Design Specialist",
  //   image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop",
  //   bio: "Ananya leads our cafe and restaurant projects with a focus on creating memorable experiences.",
  // },
]

const milestones = [
  { year: "2009", title: "Founded", description: "Nexora was established with a vision to transform spaces" },
  { year: "2012", title: "First Major Project", description: "Completed our first luxury villa renovation" },
  { year: "2015", title: "Commercial Expansion", description: "Entered the commercial and hospitality sector" },
  { year: "2018", title: "100+ Projects", description: "Reached the milestone of 100 completed projects" },
  { year: "2021", title: "Pan-India Presence", description: "Expanded operations across major Indian cities" },
  { year: "2024", title: "500+ Projects", description: "Celebrating over 500 successfully delivered projects" },
]

export default function AboutPage() {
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
                About Nexora
              </span>
              <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-background sm:text-5xl lg:text-6xl">
                <span className="text-balance">Crafting Exceptional Spaces Since 2016</span>
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-background/70">
                We are a premier interior design and renovation company dedicated to 
                transforming ordinary spaces into extraordinary environments.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section className="bg-background py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div 
                  className="aspect-[4/5] bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1887&auto=format&fit=crop')`,
                  }}
                />
                <div className="absolute -bottom-6 -right-6 flex h-32 w-32 items-center justify-center bg-accent p-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-foreground">15+</div>
                    <div className="text-xs uppercase tracking-wider text-foreground/70">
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
                  Our Story
                </span>
                <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
                  <span className="text-balance">A Legacy of Design Excellence</span>
                </h2>
                <div className="mt-6 space-y-4 text-muted-foreground">
                  <p className="text-pretty leading-relaxed">
                    Founded in 2009 by Arjun Mehta, Nexora Interior and Build Solutions 
                    began with a simple mission: to transform ordinary spaces into 
                    extraordinary environments that inspire and delight.
                  </p>
                  <p className="text-pretty leading-relaxed">
                    Over the past 15 years, we have grown from a small design studio to 
                    a full-service interior design and renovation company with a 
                    pan-India presence. Our team of talented designers, architects, and 
                    craftsmen work together to deliver projects that exceed expectations.
                  </p>
                  <p className="text-pretty leading-relaxed">
                    We specialize in residential, commercial, and hospitality projects, 
                    with a particular expertise in cafe and restaurant design. Our 
                    approach combines innovative design concepts with premium materials 
                    and meticulous attention to detail.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="bg-secondary py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-background p-8 sm:p-12"
              >
                <span className="text-xs uppercase tracking-widest text-accent">
                  Our Vision
                </span>
                <h3 className="mt-4 text-2xl font-bold text-foreground">
                  Shaping the Future of Interior Design
                </h3>
                <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                  To be the most trusted and sought-after interior design company in 
                  India, known for creating innovative, sustainable, and transformative 
                  spaces that enhance the quality of life for our clients.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-background p-8 sm:p-12"
              >
                <span className="text-xs uppercase tracking-widest text-accent">
                  Our Mission
                </span>
                <h3 className="mt-4 text-2xl font-bold text-foreground">
                  Excellence in Every Detail
                </h3>
                <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                  To deliver exceptional interior design and renovation services that 
                  transform our clients&apos; visions into reality, using innovative design 
                  concepts, premium materials, and expert craftsmanship while ensuring 
                  complete customer satisfaction.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-background py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mx-auto max-w-2xl text-center"
            >
              <span className="text-xs uppercase tracking-widest text-accent">
                What Drives Us
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
                <span className="text-balance">Our Core Values</span>
              </h2>
            </motion.div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center bg-accent">
                    <value.icon className="h-7 w-7 text-foreground" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="bg-foreground py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mx-auto max-w-2xl text-center"
            >
              <span className="text-xs uppercase tracking-widest text-accent">
                Our Journey
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-background sm:text-4xl">
                <span className="text-balance">Milestones That Define Us</span>
              </h2>
            </motion.div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="border border-background/10 p-6"
                >
                  <div className="text-3xl font-bold text-accent">
                    {milestone.year}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-background">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-sm text-background/60">
                    {milestone.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="bg-background py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mx-auto max-w-2xl text-center"
            >
              <span className="text-xs uppercase tracking-widest text-accent">
                The Experts
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
                <span className="text-balance">Meet Our Team</span>
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                Our talented team of designers and specialists bring creativity and 
                expertise to every project.
              </p>
            </motion.div>

            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group"
                >
                  <div 
                    className="aspect-[3/4] bg-cover bg-center grayscale transition-all group-hover:grayscale-0"
                    style={{ backgroundImage: `url('${member.image}')` }}
                  />
                  <div className="mt-4">
                    <h3 className="text-lg font-semibold text-foreground">
                      {member.name}
                    </h3>
                    <p className="text-sm text-accent">{member.role}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {member.bio}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-accent py-24">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                <span className="text-balance">Ready to Work With Us?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-foreground/80">
                Let&apos;s create something beautiful together. Contact us to discuss 
                your project.
              </p>
              <Button
                asChild
                size="lg"
                className="mt-8 bg-foreground text-background hover:bg-foreground/90"
              >
                <Link href="/contact">
                  Get In Touch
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

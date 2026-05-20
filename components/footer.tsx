import Link from "next/link"
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin } from "lucide-react"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
]

const services = [
  "Residential Interiors",
  "Commercial Renovation",
  "Cafe & Restaurant Design",
  "False Ceiling",
  "Custom Furniture",
  "Space Planning",
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold tracking-tight">NEXORA</h3>
              <p className="text-xs uppercase tracking-widest text-background/60">
                Interior & Build Solutions
              </p>
            </div>
            <p className="text-sm leading-relaxed text-background/70">
              Transforming ordinary spaces into elegant, functional, and visually 
              impressive environments through innovative design concepts.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-sm bg-background/10 transition-colors hover:bg-accent hover:text-foreground"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-sm bg-background/10 transition-colors hover:bg-accent hover:text-foreground"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-sm bg-background/10 transition-colors hover:bg-accent hover:text-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-6 text-sm font-semibold uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-6 text-sm font-semibold uppercase tracking-wider">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-sm text-background/70 transition-colors hover:text-accent"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-6 text-sm font-semibold uppercase tracking-wider">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                <span className="text-sm text-background/70">
                  Phase 5B Ghauri Town,<br />
                  Islamabad, Pakistan
                </span>
              </li>
              <li>
                <a
                  href="tel:+923182533440"
                  className="flex items-center gap-3 text-sm text-background/70 transition-colors hover:text-accent"
                >
                  <Phone className="h-5 w-5 flex-shrink-0 text-accent" />
                  +92 3182533 440
                </a>
              </li>
              <li>
                <a
                  href="mailto:infonexora@gmail.com"
                  className="flex items-center gap-3 text-sm text-background/70 transition-colors hover:text-accent"
                >
                  <Mail className="h-5 w-5 flex-shrink-0 text-accent" />
                  infonexora@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-8 sm:flex-row">
          <p className="text-sm text-background/50">
            &copy; {new Date().getFullYear()} Nexora Interior. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-background/50">
            <Link href="/privacy" className="hover:text-accent">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-accent">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

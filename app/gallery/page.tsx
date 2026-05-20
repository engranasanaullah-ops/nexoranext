"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

const galleryCategories = [
  "All",
  "Living Rooms",
  "Bedrooms",
  "Kitchens",
  "Offices",
  "Cafes",
  "Restaurants",
]

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2074&auto=format&fit=crop",
    category: "Living Rooms",
    title: "Modern Living Space",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
    category: "Living Rooms",
    title: "Contemporary Living Room",
  },
  {
    id: 3,
    src: "/images/bed1.jpeg",
    category: "Bedrooms",
    title: "Luxury Master Bedroom",
  },
  {
    id: 4,
    src: "/images/bed3.jpeg",
    category: "Bedrooms",
    title: "Luxury Master Bedroom",
  },
  {
    id: 5,
    src: "/images/kit1.jpeg",
    category: "Kitchens",
    title: "Modern Kitchen Design",
  },
   {
    id: 6,
    src: "/images/kit2.jpeg",
    category: "Kitchens",
    title: "Modern Kitchen Design",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop",
    category: "Cafes",
    title: "Artisan Cafe Interior",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    category: "Offices",
    title: "Corporate Office Space",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop",
    category: "Restaurants",
    title: "Fine Dining Restaurant",
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
    category: "Living Rooms",
    title: "Minimalist Living Area",
  },
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop",
    category: "Offices",
    title: "Tech Office Interior",
  },
  {
    id: 12,
    src: "/images/bed2.jpeg",
    category: "Bedrooms",
    title: "Cozy Bedroom Suite",
  },
  {
    id: 13,
    src: "/images/img1.jpeg",
    category: "Living Rooms",
    title: "Elegant Office Space",
  },
  {
    id: 14,
    src: "/images/img5.jpeg",
    category: "Restaurants",
    title: "Star Light Design",
  },
]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const filteredImages = activeCategory === "All"
    ? galleryImages
    : galleryImages.filter((image) => image.category === activeCategory)

  const currentIndex = selectedImage !== null 
    ? filteredImages.findIndex((img) => img.id === selectedImage)
    : -1

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedImage(filteredImages[currentIndex - 1].id)
    }
  }

  const handleNext = () => {
    if (currentIndex < filteredImages.length - 1) {
      setSelectedImage(filteredImages[currentIndex + 1].id)
    }
  }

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
                Our Work
              </span>
              <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-background sm:text-5xl lg:text-6xl">
                <span className="text-balance">Project Gallery</span>
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-background/70">
                Browse through our collection of stunning interior designs, from 
                cozy homes to elegant commercial spaces.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="bg-background py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Category Filter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-12 flex flex-wrap justify-center gap-3"
            >
              {galleryCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2 text-sm font-medium transition-all ${
                    activeCategory === category
                      ? "bg-foreground text-background"
                      : "bg-secondary text-foreground hover:bg-foreground hover:text-background"
                  }`}
                >
                  {category}
                </button>
              ))}
            </motion.div>

            {/* Masonry-style Grid */}
            <motion.div
              layout
              className="columns-1 gap-4 sm:columns-2 lg:columns-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredImages.map((image, index) => (
                  <motion.div
                    key={image.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="mb-4 break-inside-avoid"
                  >
                    <button
                      onClick={() => setSelectedImage(image.id)}
                      className="group relative block w-full overflow-hidden"
                    >
                      <img
                        src={image.src}
                        alt={image.title}
                        className="w-full transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100">
                        <div className="p-4">
                          <p className="text-xs uppercase tracking-wider text-accent">
                            {image.category}
                          </p>
                          <h3 className="text-lg font-semibold text-background">
                            {image.title}
                          </h3>
                        </div>
                      </div>
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/95 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={(e) => {
                e.stopPropagation()
                setSelectedImage(null)
              }}
              className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center text-background transition-colors hover:text-accent"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            {currentIndex > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handlePrev()
                }}
                className="absolute left-4 flex h-12 w-12 items-center justify-center text-background transition-colors hover:text-accent"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-8 w-8" />
              </button>
            )}

            {currentIndex < filteredImages.length - 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleNext()
                }}
                className="absolute right-4 flex h-12 w-12 items-center justify-center text-background transition-colors hover:text-accent"
                aria-label="Next image"
              >
                <ChevronRight className="h-8 w-8" />
              </button>
            )}

            <motion.img
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={filteredImages[currentIndex]?.src}
              alt={filteredImages[currentIndex]?.title}
              className="max-h-[85vh] max-w-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
              <p className="text-xs uppercase tracking-wider text-accent">
                {filteredImages[currentIndex]?.category}
              </p>
              <h3 className="text-lg font-semibold text-background">
                {filteredImages[currentIndex]?.title}
              </h3>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
      <WhatsAppButton />
    </>
  )
}

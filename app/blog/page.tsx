"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Calendar, User, Clock, Search } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Input } from "@/components/ui/input"

const categories = [
  "All",
  "Interior Design",
  "Renovation Tips",
  "Cafe Design",
  "Home Decor",
  "Trends",
]

const blogPosts = [
  {
    id: 1,
    title: "10 Modern False Ceiling Designs for Your Living Room",
    excerpt: "Discover the latest false ceiling trends that can transform your living room into a stunning space with elegant lighting and contemporary aesthetics.",
    category: "Interior Design",
    author: "Priya Sharma",
    date: "May 10, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
    slug: "modern-false-ceiling-designs",
  },
  {
    id: 2,
    title: "Creating Instagram-Worthy Cafe Interiors: A Complete Guide",
    excerpt: "Learn how to design a cafe that not only serves great coffee but also becomes a social media hotspot with photogenic corners and unique ambiance.",
    category: "Cafe Design",
    author: "Ananya Patel",
    date: "May 5, 2024",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f254?q=80&w=2047&auto=format&fit=crop",
    slug: "instagram-worthy-cafe-interiors",
  },
  {
    id: 3,
    title: "Budget-Friendly Home Renovation Ideas That Make a Big Impact",
    excerpt: "Transform your home without breaking the bank. Discover smart renovation strategies that deliver maximum visual impact on a modest budget.",
    category: "Renovation Tips",
    author: "Rahul Kumar",
    date: "April 28, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
    slug: "budget-friendly-renovation-ideas",
  },
  {
    id: 4,
    title: "The Psychology of Colors in Interior Design",
    excerpt: "Understanding how different colors affect mood and perception can help you choose the perfect palette for each room in your home or office.",
    category: "Interior Design",
    author: "Priya Sharma",
    date: "April 20, 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1932&auto=format&fit=crop",
    slug: "psychology-of-colors-interior-design",
  },
  {
    id: 5,
    title: "2024 Interior Design Trends: What&apos;s In and What&apos;s Out",
    excerpt: "Stay ahead of the curve with our comprehensive guide to the hottest interior design trends of 2024, from sustainable materials to bold textures.",
    category: "Trends",
    author: "Arjun Mehta",
    date: "April 15, 2024",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2074&auto=format&fit=crop",
    slug: "2024-interior-design-trends",
  },
  {
    id: 6,
    title: "Maximizing Small Spaces: Clever Storage Solutions",
    excerpt: "Make the most of every square foot with innovative storage ideas and space-saving furniture that combine functionality with style.",
    category: "Home Decor",
    author: "Rahul Kumar",
    date: "April 8, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=1992&auto=format&fit=crop",
    slug: "maximizing-small-spaces-storage",
  },
]

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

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
                Insights & Inspiration
              </span>
              <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-background sm:text-5xl lg:text-6xl">
                <span className="text-balance">Interior Design Blog</span>
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-background/70">
                Explore the latest trends, tips, and inspiration for transforming 
                your spaces into beautiful, functional environments.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Blog Section */}
        <section className="bg-background py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Search & Filters */}
            <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              {/* Search */}
              <div className="relative max-w-md flex-1">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border-border bg-secondary pl-10"
                />
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 text-sm font-medium transition-all ${
                      activeCategory === category
                        ? "bg-foreground text-background"
                        : "bg-secondary text-foreground hover:bg-foreground hover:text-background"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Featured Post */}
            {filteredPosts.length > 0 && activeCategory === "All" && searchQuery === "" && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-16"
              >
                <Link href={`/blog/${filteredPosts[0].slug}`} className="group grid gap-8 lg:grid-cols-2">
                  <div 
                    className="aspect-[16/10] bg-cover bg-center transition-transform duration-500 group-hover:scale-[1.02]"
                    style={{ backgroundImage: `url('${filteredPosts[0].image}')` }}
                  />
                  <div className="flex flex-col justify-center">
                    <span className="mb-4 inline-block w-fit bg-accent px-3 py-1 text-xs font-medium uppercase tracking-wider text-foreground">
                      {filteredPosts[0].category}
                    </span>
                    <h2 className="text-2xl font-bold text-foreground transition-colors group-hover:text-accent sm:text-3xl lg:text-4xl">
                      {filteredPosts[0].title}
                    </h2>
                    <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                      {filteredPosts[0].excerpt}
                    </p>
                    <div className="mt-6 flex items-center gap-6 text-sm text-muted-foreground">
                      <span className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {filteredPosts[0].author}
                      </span>
                      <span className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {filteredPosts[0].date}
                      </span>
                      <span className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {filteredPosts[0].readTime}
                      </span>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent">
                      Read Article
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )}

            {/* Blog Grid */}
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {(activeCategory === "All" && searchQuery === "" ? filteredPosts.slice(1) : filteredPosts).map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link href={`/blog/${post.slug}`} className="group block">
                    <div 
                      className="aspect-[16/10] bg-cover bg-center transition-transform duration-500 group-hover:scale-[1.02]"
                      style={{ backgroundImage: `url('${post.image}')` }}
                    />
                    <div className="mt-4">
                      <span className="text-xs font-medium uppercase tracking-wider text-accent">
                        {post.category}
                      </span>
                      <h3 className="mt-2 text-xl font-semibold text-foreground transition-colors group-hover:text-accent">
                        {post.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {post.excerpt}
                      </p>
                      <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                        <span>{post.author}</span>
                        <span>|</span>
                        <span>{post.date}</span>
                        <span>|</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="py-16 text-center">
                <p className="text-lg text-muted-foreground">
                  No articles found matching your criteria.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="bg-foreground py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mx-auto max-w-2xl text-center"
            >
              <h2 className="text-3xl font-bold text-background sm:text-4xl">
                <span className="text-balance">Get Design Inspiration Delivered</span>
              </h2>
              <p className="mt-4 text-background/70">
                Subscribe to our newsletter for the latest interior design tips, 
                trends, and exclusive project showcases.
              </p>
              <form className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="border-background/20 bg-transparent text-background placeholder:text-background/50 sm:w-80"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center bg-accent px-8 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent/90"
                >
                  Subscribe
                  <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </form>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

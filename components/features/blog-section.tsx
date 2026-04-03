import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, BookOpen } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export const blogPosts = [
  {
    id: 1,
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 16",
    excerpt: "Learn how to build modern web applications with the latest version of Next.js and its powerful features.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
    date: "2026-03-15",
    category: "tutorials",
    tags: ["Next.js", "React", "Web Development"],
    readTime: "5 min read",
  },
  {
    id: 2,
    slug: "tailwind-css-best-practices",
    title: "Tailwind CSS Best Practices",
    excerpt: "Discover the best practices for using Tailwind CSS to create beautiful and maintainable stylesheets.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
    date: "2026-03-10",
    category: "tutorials",
    tags: ["Tailwind CSS", "CSS", "Design"],
    readTime: "7 min read",
  },
  {
    id: 3,
    slug: "react-hooks-deep-dive",
    title: "React Hooks Deep Dive",
    excerpt: "A comprehensive guide to understanding and using React hooks effectively in your applications.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop",
    date: "2026-03-05",
    category: "guides",
    tags: ["React", "JavaScript", "Hooks"],
    readTime: "10 min read",
  },
]

export function BlogSection() {
  const featuredPosts = blogPosts.slice(0, 3)

  return (
    <section id="blog" className="relative py-24 md:py-32">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/50 via-muted/30 to-background" />
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>
      
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-16 flex flex-col items-center gap-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <BookOpen className="h-4 w-4" />
            Blog
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Latest Blog Posts
          </h2>
          <p className="max-w-2xl text-pretty text-lg text-muted-foreground">
            I write about web development, design, and technology. Check out my latest articles.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredPosts.map((post, index) => (
            <article 
              key={post.id} 
              className="group relative overflow-hidden rounded-3xl border border-border/50 bg-card/80 backdrop-blur-sm transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <div className="absolute left-4 top-4">
                  <Badge className="bg-primary/90 text-primary-foreground backdrop-blur-sm">
                    {post.category}
                  </Badge>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <div className="mb-3 flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span>{post.readTime}</span>
                </div>
                
                <h3 className="mb-2 line-clamp-2 text-xl font-semibold transition-colors group-hover:text-primary">
                  {post.title}
                </h3>
                
                <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
                
                <Link 
                  href={`/blog/${post.slug}`} 
                  className="inline-flex items-center font-medium text-primary transition-all group-hover:gap-2"
                >
                  Read Article
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button asChild size="lg" variant="outline" className="group rounded-full">
            <Link href="/blog">
              View All Posts
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

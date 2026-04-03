import type { Metadata } from "next"
import { BlogList } from "@/components/features/blog/blog-list"
import { blogPosts, categories } from "@/lib/blog-data"

export const metadata: Metadata = {
  title: "Blog | Lenjohn Opalong",
  description: "Read articles about web development, design, and technology by Lenjohn Opalong.",
}

export default function BlogPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-12 flex flex-col items-center gap-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Blog</h1>
          <p className="max-w-2xl text-muted-foreground">
            Thoughts, tutorials, and insights about web development and design.
          </p>
        </div>

        <BlogList posts={blogPosts} categories={categories} />
      </div>
    </div>
  )
}

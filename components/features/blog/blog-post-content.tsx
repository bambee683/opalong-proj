import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Calendar, Tag } from "lucide-react"
import type { BlogPost } from "@/lib/blog-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface BlogPostContentProps {
  post: BlogPost
}

export function BlogPostContent({ post }: BlogPostContentProps) {
  return (
    <article className="py-20">
      <div className="container mx-auto max-w-4xl px-4">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/blog">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Link>
        </Button>

        <header className="mb-8">
          <div className="relative mb-8 aspect-video overflow-hidden rounded-lg">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
            <Link href={`/category/${post.category}`}>
              <Badge>{post.category}</Badge>
            </Link>
          </div>

          <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <p className="mt-4 text-lg text-muted-foreground">{post.excerpt}</p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Tag className="h-4 w-4 text-muted-foreground" />
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </header>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          {post.content.split("\n").map((paragraph, index) => {
            if (paragraph.startsWith("# ")) {
              return (
                <h1 key={index} className="text-3xl font-bold">
                  {paragraph.replace("# ", "")}
                </h1>
              )
            }
            if (paragraph.startsWith("## ")) {
              return (
                <h2 key={index} className="mt-8 text-2xl font-semibold">
                  {paragraph.replace("## ", "")}
                </h2>
              )
            }
            if (paragraph.startsWith("### ")) {
              return (
                <h3 key={index} className="mt-6 text-xl font-semibold">
                  {paragraph.replace("### ", "")}
                </h3>
              )
            }
            if (paragraph.startsWith("```")) {
              return null
            }
            if (paragraph.startsWith("1. ") || paragraph.startsWith("- ")) {
              return (
                <li key={index} className="ml-6">
                  {paragraph.replace(/^[\d\-\.\s]+/, "")}
                </li>
              )
            }
            if (paragraph.trim()) {
              return (
                <p key={index} className="mt-4 text-muted-foreground">
                  {paragraph}
                </p>
              )
            }
            return null
          })}
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <h3 className="mb-4 text-lg font-semibold">Browse by Date</h3>
          <div className="flex flex-wrap gap-2">
            <Link href="/date/2026" className="text-primary hover:underline">
              2026
            </Link>
            <Link href="/date/2026/03" className="text-primary hover:underline">
              March 2026
            </Link>
            <Link href="/date/2026/02" className="text-primary hover:underline">
              February 2026
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}

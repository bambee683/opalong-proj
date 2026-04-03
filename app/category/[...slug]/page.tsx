import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Calendar, ArrowRight } from "lucide-react"
import { blogPosts, categories, getBlogPostsByCategory } from "@/lib/blog-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface CategoryPageProps {
  params: Promise<{
    slug: string[]
  }>
}

export async function generateStaticParams() {
  const params = []
  
  // Generate params for each category
  for (const category of categories) {
    params.push({ slug: [category.slug] })
  }
  
  // Generate params for subcategories (category/tag combinations)
  for (const category of categories) {
    const posts = getBlogPostsByCategory(category.slug)
    const tags = new Set(posts.flatMap((p) => p.tags))
    for (const tag of tags) {
      params.push({ slug: [category.slug, tag.toLowerCase().replace(/\s+/g, "-")] })
    }
  }
  
  return params
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const categorySlug = slug[0]
  const category = categories.find((c) => c.slug === categorySlug)

  if (!category) {
    return {
      title: "Category Not Found | Lenjohn Opalong",
    }
  }

  const subcategory = slug[1] ? slug[1].replace(/-/g, " ") : null

  return {
    title: subcategory
      ? `${category.name} - ${subcategory} | Lenjohn Opalong`
      : `${category.name} | Lenjohn Opalong`,
    description: category.description,
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const categorySlug = slug[0]
  const subcategory = slug[1] ? slug[1].replace(/-/g, " ") : null

  const category = categories.find((c) => c.slug === categorySlug)

  if (!category) {
    return (
      <div className="py-20">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <h1 className="text-4xl font-bold">Category Not Found</h1>
          <p className="mt-4 text-muted-foreground">
            The category you&apos;re looking for doesn&apos;t exist.
          </p>
          <Button asChild className="mt-8">
            <Link href="/blog">Back to Blog</Link>
          </Button>
        </div>
      </div>
    )
  }

  let posts = getBlogPostsByCategory(categorySlug)

  // Filter by subcategory (tag) if provided
  if (subcategory) {
    posts = posts.filter((post) =>
      post.tags.some((tag) => tag.toLowerCase() === subcategory.toLowerCase())
    )
  }

  return (
    <div className="py-20">
      <div className="container mx-auto max-w-6xl px-4">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/blog">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Link>
        </Button>

        <div className="mb-12 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/blog" className="hover:text-foreground">
              Blog
            </Link>
            <span>/</span>
            <Link href={`/category/${categorySlug}`} className="hover:text-foreground">
              {category.name}
            </Link>
            {subcategory && (
              <>
                <span>/</span>
                <span className="text-foreground">{subcategory}</span>
              </>
            )}
          </div>

          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            {subcategory ? `${category.name}: ${subcategory}` : category.name}
          </h1>
          <p className="text-muted-foreground">{category.description}</p>
        </div>

        {/* Subcategory navigation */}
        <div className="mb-8 flex flex-wrap gap-2">
          <span className="text-sm text-muted-foreground">Filter by tag:</span>
          {[...new Set(getBlogPostsByCategory(categorySlug).flatMap((p) => p.tags))].map(
            (tag) => (
              <Link
                key={tag}
                href={`/category/${categorySlug}/${tag.toLowerCase().replace(/\s+/g, "-")}`}
                className={`text-sm ${
                  subcategory?.toLowerCase() === tag.toLowerCase()
                    ? "font-medium text-foreground"
                    : "text-primary hover:underline"
                }`}
              >
                {tag}
              </Link>
            )
          )}
        </div>

        {posts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Card key={post.id} className="group overflow-hidden border-border/50 bg-card/50">
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3">
                    <Badge>{post.category}</Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                  <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="line-clamp-2">{post.excerpt}</CardDescription>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="ghost" className="p-0">
                    <Link href={`/blog/${post.slug}`}>
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-lg text-muted-foreground">No posts found in this category.</p>
            <Button asChild className="mt-4">
              <Link href="/blog">View all posts</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Calendar, ArrowRight } from "lucide-react"
import { blogPosts, getBlogPostsByDate } from "@/lib/blog-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface DateFilterPageProps {
  params: Promise<{
    date?: string[]
  }>
}

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
]

export async function generateStaticParams() {
  const params: { date?: string[] }[] = []
  
  // Add root path (all posts)
  params.push({ date: undefined })
  
  // Get unique years
  const years = new Set(blogPosts.map((p) => new Date(p.date).getFullYear().toString()))
  for (const year of years) {
    params.push({ date: [year] })
    
    // Get unique months for each year
    const months = new Set(
      blogPosts
        .filter((p) => new Date(p.date).getFullYear().toString() === year)
        .map((p) => (new Date(p.date).getMonth() + 1).toString().padStart(2, "0"))
    )
    for (const month of months) {
      params.push({ date: [year, month] })
      
      // Get unique days for each month
      const days = new Set(
        blogPosts
          .filter((p) => {
            const d = new Date(p.date)
            return (
              d.getFullYear().toString() === year &&
              (d.getMonth() + 1).toString().padStart(2, "0") === month
            )
          })
          .map((p) => new Date(p.date).getDate().toString().padStart(2, "0"))
      )
      for (const day of days) {
        params.push({ date: [year, month, day] })
      }
    }
  }
  
  return params
}

export async function generateMetadata({ params }: DateFilterPageProps): Promise<Metadata> {
  const { date } = await params
  
  if (!date || date.length === 0) {
    return {
      title: "Posts by Date | Lenjohn Opalong",
      description: "Browse all blog posts organized by date.",
    }
  }

  const [year, month, day] = date
  let title = "Posts"

  if (year && month && day) {
    title = `Posts from ${monthNames[parseInt(month) - 1]} ${parseInt(day)}, ${year}`
  } else if (year && month) {
    title = `Posts from ${monthNames[parseInt(month) - 1]} ${year}`
  } else if (year) {
    title = `Posts from ${year}`
  }

  return {
    title: `${title} | Lenjohn Opalong`,
    description: `Browse blog posts from ${title.replace("Posts from ", "")}.`,
  }
}

export default async function DateFilterPage({ params }: DateFilterPageProps) {
  const { date } = await params
  const [year, month, day] = date || []

  const posts = getBlogPostsByDate(year, month, day)

  // Build page title
  let pageTitle = "All Posts"
  let breadcrumbs: { label: string; href: string }[] = []

  if (year) {
    breadcrumbs.push({ label: year, href: `/date/${year}` })
    pageTitle = `Posts from ${year}`
  }
  if (month) {
    const monthName = monthNames[parseInt(month) - 1]
    breadcrumbs.push({ label: monthName, href: `/date/${year}/${month}` })
    pageTitle = `Posts from ${monthName} ${year}`
  }
  if (day) {
    breadcrumbs.push({ label: day, href: `/date/${year}/${month}/${day}` })
    pageTitle = `Posts from ${monthNames[parseInt(month) - 1]} ${parseInt(day)}, ${year}`
  }

  // Get available date options for navigation
  const availableYears = [...new Set(blogPosts.map((p) => new Date(p.date).getFullYear()))]
  const availableMonths = year
    ? [
        ...new Set(
          blogPosts
            .filter((p) => new Date(p.date).getFullYear().toString() === year)
            .map((p) => new Date(p.date).getMonth() + 1)
        ),
      ]
    : []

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
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/date" className="hover:text-foreground">
              Date Archive
            </Link>
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.href} className="flex items-center gap-2">
                <span>/</span>
                {index === breadcrumbs.length - 1 ? (
                  <span className="text-foreground">{crumb.label}</span>
                ) : (
                  <Link href={crumb.href} className="hover:text-foreground">
                    {crumb.label}
                  </Link>
                )}
              </span>
            ))}
          </div>

          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{pageTitle}</h1>
          <p className="text-muted-foreground">
            {posts.length} {posts.length === 1 ? "post" : "posts"} found
          </p>
        </div>

        {/* Date navigation */}
        <div className="mb-8 flex flex-col gap-4 rounded-lg border border-border/50 bg-card/50 p-4">
          <h3 className="font-semibold">Browse by Date</h3>
          <div className="flex flex-wrap gap-4">
            <div className="flex flex-col gap-2">
              <span className="text-sm text-muted-foreground">Year:</span>
              <div className="flex flex-wrap gap-2">
                {availableYears.map((y) => (
                  <Link
                    key={y}
                    href={`/date/${y}`}
                    className={`rounded-md px-3 py-1 text-sm ${
                      year === y.toString()
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    {y}
                  </Link>
                ))}
              </div>
            </div>
            {year && availableMonths.length > 0 && (
              <div className="flex flex-col gap-2">
                <span className="text-sm text-muted-foreground">Month:</span>
                <div className="flex flex-wrap gap-2">
                  {availableMonths.sort((a, b) => a - b).map((m) => (
                    <Link
                      key={m}
                      href={`/date/${year}/${m.toString().padStart(2, "0")}`}
                      className={`rounded-md px-3 py-1 text-sm ${
                        month === m.toString().padStart(2, "0")
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      }`}
                    >
                      {monthNames[m - 1]}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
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
                    <Link
                      href={`/date/${new Date(post.date).getFullYear()}/${(new Date(post.date).getMonth() + 1).toString().padStart(2, "0")}/${new Date(post.date).getDate().toString().padStart(2, "0")}`}
                      className="hover:underline"
                    >
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </Link>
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
            <p className="text-lg text-muted-foreground">No posts found for this date.</p>
            <Button asChild className="mt-4">
              <Link href="/date">View all dates</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export interface BlogPost {
  id: number
  slug: string
  title: string
  excerpt: string
  content: string
  image: string
  date: string
  category: string
  tags: string[]
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 16",
    excerpt: "Learn how to build modern web applications with the latest version of Next.js and its powerful features.",
    content: `
# Getting Started with Next.js 16

Next.js 16 brings exciting new features and improvements that make building web applications even more enjoyable.

## Key Features

### 1. Improved Performance
Next.js 16 includes significant performance improvements, making your applications faster than ever.

### 2. Enhanced Developer Experience
The new version offers better error messages, faster refresh times, and improved debugging tools.

### 3. Better TypeScript Support
TypeScript integration has been improved with better type inference and error handling.

## Getting Started

To create a new Next.js project, run:

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

This will set up a new project with all the latest features and configurations.

## Conclusion

Next.js 16 is a major step forward in React framework development. Start building your next project with these powerful features today!
    `,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
    date: "2026-03-15",
    category: "tutorials",
    tags: ["Next.js", "React", "Web Development"],
  },
  {
    id: 2,
    slug: "tailwind-css-best-practices",
    title: "Tailwind CSS Best Practices",
    excerpt: "Discover the best practices for using Tailwind CSS to create beautiful and maintainable stylesheets.",
    content: `
# Tailwind CSS Best Practices

Tailwind CSS has revolutionized how we write CSS. Here are some best practices to make the most of it.

## 1. Use Components

Instead of repeating utility classes, extract them into reusable components.

## 2. Leverage the Config

Customize your tailwind.config.ts to match your design system.

## 3. Use @apply Sparingly

While @apply can be useful, prefer using utility classes directly in your markup.

## 4. Keep It Organized

Group related utilities together for better readability.

## Conclusion

Following these practices will help you write cleaner, more maintainable Tailwind CSS code.
    `,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
    date: "2026-03-10",
    category: "tutorials",
    tags: ["Tailwind CSS", "CSS", "Design"],
  },
  {
    id: 3,
    slug: "react-hooks-deep-dive",
    title: "React Hooks Deep Dive",
    excerpt: "A comprehensive guide to understanding and using React hooks effectively in your applications.",
    content: `
# React Hooks Deep Dive

React Hooks have transformed how we write React components. Let's explore them in depth.

## useState

The most basic hook for managing state in functional components.

\`\`\`jsx
const [count, setCount] = useState(0)
\`\`\`

## useEffect

Handle side effects in your components.

## useContext

Share state across components without prop drilling.

## Custom Hooks

Create your own hooks to share logic between components.

## Conclusion

Mastering React Hooks is essential for modern React development.
    `,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop",
    date: "2026-03-05",
    category: "guides",
    tags: ["React", "JavaScript", "Hooks"],
  },
  {
    id: 4,
    slug: "typescript-tips-and-tricks",
    title: "TypeScript Tips and Tricks",
    excerpt: "Level up your TypeScript skills with these advanced tips and tricks for better type safety.",
    content: `
# TypeScript Tips and Tricks

TypeScript helps catch errors early and improves code quality. Here are some advanced tips.

## 1. Use Utility Types

Leverage built-in utility types like Partial, Required, Pick, and Omit.

## 2. Discriminated Unions

Create type-safe unions with a common discriminant property.

## 3. Template Literal Types

Use template literals to create complex string types.

## Conclusion

These tips will help you write more robust TypeScript code.
    `,
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&h=400&fit=crop",
    date: "2026-02-28",
    category: "guides",
    tags: ["TypeScript", "JavaScript", "Programming"],
  },
  {
    id: 5,
    slug: "web-accessibility-guide",
    title: "Complete Web Accessibility Guide",
    excerpt: "Make your websites accessible to everyone with this comprehensive guide to web accessibility.",
    content: `
# Complete Web Accessibility Guide

Building accessible websites is not just about compliance—it's about inclusion.

## Why Accessibility Matters

- Legal compliance
- Better user experience for everyone
- Improved SEO

## Key Principles

1. Perceivable
2. Operable
3. Understandable
4. Robust

## Conclusion

Start implementing accessibility today to make the web better for everyone.
    `,
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600&h=400&fit=crop",
    date: "2026-02-20",
    category: "guides",
    tags: ["Accessibility", "HTML", "Web Development"],
  },
  {
    id: 6,
    slug: "building-rest-apis",
    title: "Building REST APIs with Node.js",
    excerpt: "Learn how to build scalable and maintainable REST APIs using Node.js and Express.",
    content: `
# Building REST APIs with Node.js

Creating robust APIs is crucial for modern web development.

## Setting Up

Start with Express.js for a minimal, flexible framework.

## Best Practices

1. Use proper HTTP methods
2. Return appropriate status codes
3. Version your API
4. Implement proper error handling

## Conclusion

Follow these practices to build APIs that scale.
    `,
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
    date: "2026-02-15",
    category: "tutorials",
    tags: ["Node.js", "API", "Backend"],
  },
]

export const categories = [
  { slug: "tutorials", name: "Tutorials", description: "Step-by-step guides and tutorials" },
  { slug: "guides", name: "Guides", description: "Comprehensive guides and best practices" },
  { slug: "news", name: "News", description: "Latest news and updates" },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((post) => post.category === category)
}

export function getBlogPostsByTag(tag: string): BlogPost[] {
  return blogPosts.filter((post) => post.tags.includes(tag))
}

export function getBlogPostsByDate(year?: string, month?: string, day?: string): BlogPost[] {
  return blogPosts.filter((post) => {
    const postDate = new Date(post.date)
    if (year && postDate.getFullYear().toString() !== year) return false
    if (month && (postDate.getMonth() + 1).toString().padStart(2, "0") !== month) return false
    if (day && postDate.getDate().toString().padStart(2, "0") !== day) return false
    return true
  })
}

export function getAllTags(): string[] {
  const tags = new Set<string>()
  blogPosts.forEach((post) => post.tags.forEach((tag) => tags.add(tag)))
  return Array.from(tags)
}

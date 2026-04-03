"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

const socialLinks = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "mailto:lenjohnopalong@gmail.com", label: "Email" },
]

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "20+", label: "Projects Done" },
  { value: "15+", label: "Happy Clients" },
]

export function HeroSection() {
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const element = document.getElementById("contact")
    if (element) {
      const offsetTop = element.offsetTop - 80
      window.scrollTo({ top: offsetTop, behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -right-32 -top-32 h-[600px] w-[600px] rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-[600px] w-[600px] rounded-full bg-accent/8 blur-3xl" />
        <div className="absolute left-1/3 top-1/3 h-[400px] w-[400px] rounded-full bg-primary/5 blur-3xl" />
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:50px_50px] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)]" />
      </div>

      <div className="container mx-auto flex max-w-6xl items-center px-4 py-16 md:min-h-[calc(100vh-4rem)] md:py-0">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                <Sparkles className="h-4 w-4" />
                Available for new projects
              </div>
              <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                Hi, I&apos;m{" "}
                <span className="relative">
                  <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
                    Lenjohn Opalong
                  </span>
                  <span className="absolute -bottom-2 left-0 h-1 w-full rounded-full bg-gradient-to-r from-primary to-accent opacity-50" />
                </span>
              </h1>
              <p className="text-xl font-medium text-foreground/80 sm:text-2xl">
                Web Developer & Designer
              </p>
            </div>

            <p className="max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
              I craft beautiful, functional, and user-centered digital experiences. 
              Passionate about clean code, modern design, and bringing ideas to life.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="group h-12 px-6 text-base">
                <Link href="#contact" onClick={handleScrollToContact}>
                  Get in Touch
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="h-12 px-6 text-base">
                <Link href="/resume.pdf" target="_blank">
                  <Download className="mr-2 h-4 w-4" />
                  Download CV
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-4 flex gap-8 border-t border-border/50 pt-8">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-3xl font-bold text-primary">{stat.value}</span>
                  <span className="text-sm text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-muted-foreground">Find me on</span>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition-all duration-300 hover:scale-110 hover:border-primary hover:bg-primary hover:text-primary-foreground hover:shadow-lg hover:shadow-primary/20"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            {/* Decorative ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 via-transparent to-accent/30 blur-2xl" />
            
            {/* Main image container */}
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-border/50 bg-gradient-to-br from-card via-card to-muted p-3 shadow-2xl">
              <div className="relative h-full w-full overflow-hidden rounded-2xl bg-muted">
                <Image
                  src="/images/profile.png"
                  alt="Lenjohn Opalong"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              
              {/* Overlay gradient */}
              <div className="absolute inset-3 rounded-2xl bg-gradient-to-t from-background/40 via-transparent to-transparent" />
            </div>

            {/* Floating cards */}
            <div className="absolute -right-4 top-8 rounded-2xl border border-border bg-card/95 px-5 py-3 shadow-xl backdrop-blur-sm lg:-right-8">
              <p className="text-2xl font-bold text-primary">3+</p>
              <p className="text-xs text-muted-foreground">Years Exp.</p>
            </div>
            <div className="absolute -left-4 bottom-16 rounded-2xl border border-border bg-card/95 px-5 py-3 shadow-xl backdrop-blur-sm lg:-left-8">
              <p className="text-2xl font-bold text-primary">20+</p>
              <p className="text-xs text-muted-foreground">Projects</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce md:block">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">Scroll to explore</span>
          <div className="h-10 w-6 rounded-full border-2 border-primary/50 p-1">
            <div className="h-2 w-full rounded-full bg-primary" />
          </div>
        </div>
      </div>
    </section>
  )
}

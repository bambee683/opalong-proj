import { Code2, Palette, Rocket, Users, Zap, Target } from "lucide-react"

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable, and efficient code following industry best practices.",
    color: "from-blue-500/20 to-blue-600/20",
  },
  {
    icon: Palette,
    title: "Modern Design",
    description: "Creating visually stunning interfaces with keen attention to user experience.",
    color: "from-pink-500/20 to-pink-600/20",
  },
  {
    icon: Rocket,
    title: "Performance",
    description: "Building lightning-fast applications optimized for the best user experience.",
    color: "from-orange-500/20 to-orange-600/20",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working seamlessly with teams to deliver exceptional solutions on time.",
    color: "from-green-500/20 to-green-600/20",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "Staying current with latest technologies to build cutting-edge solutions.",
    color: "from-yellow-500/20 to-yellow-600/20",
  },
  {
    icon: Target,
    title: "Goal-Oriented",
    description: "Focused on delivering results that exceed expectations and drive success.",
    color: "from-purple-500/20 to-purple-600/20",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/50 via-muted/30 to-background" />
        <div className="absolute left-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>
      
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-16 flex flex-col items-center gap-4 text-center">
          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            About Me
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Passionate Developer, Creative Problem Solver
          </h2>
          <p className="max-w-2xl text-pretty text-lg text-muted-foreground">
            I&apos;m a web developer with a passion for creating beautiful digital experiences.
            I transform ideas into reality through code and design.
          </p>
        </div>

        {/* Highlight cards */}
        <div className="mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item, index) => (
            <div 
              key={item.title} 
              className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/80 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
              <div className="relative">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Journey and Education */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-border/50 bg-card/80 p-8 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:shadow-lg">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Rocket className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">My Journey</h3>
            </div>
            <div className="space-y-4 text-muted-foreground">
              <p className="leading-relaxed">
                My journey in web development began with a curiosity about how websites work.
                Since then, I&apos;ve been continuously learning and mastering various technologies.
              </p>
              <p className="leading-relaxed">
                I believe in writing clean, maintainable code and creating user-friendly
                interfaces. Every project is an opportunity to innovate and push boundaries.
              </p>
            </div>
          </div>
          
          <div className="rounded-3xl border border-border/50 bg-card/80 p-8 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:shadow-lg">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Education</h3>
            </div>
            <div className="space-y-4">
              <div className="rounded-xl border border-border/30 bg-background/50 p-5 transition-all duration-300 hover:border-primary/30 hover:bg-background">
                <p className="font-semibold">Bachelor of Science in Information Technology</p>
                <p className="text-sm text-muted-foreground">University Name - 2020 - Present</p>
              </div>
              <div className="rounded-xl border border-border/30 bg-background/50 p-5 transition-all duration-300 hover:border-primary/30 hover:bg-background">
                <p className="font-semibold">Web Development Certification</p>
                <p className="text-sm text-muted-foreground">Online Course - 2022</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

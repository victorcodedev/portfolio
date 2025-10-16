"use client"

import { motion } from "framer-motion"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  const handleClick = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20 animate-gradient" />

      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/30 rounded-full blur-[120px] animate-pulse delay-1000" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-6"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 text-balance px-4">
              <span className="bg-gradient-to-r from-primary via-accent to-accent-2 bg-clip-text text-transparent animate-gradient-text">
                Software Developer
              </span>
            </h1>
          </motion.div>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance leading-relaxed px-4"
            >
                Fullstack developer delivering scalable systems with{" "}
                <span className="text-accent font-semibold">Java/Spring Boot</span> and{" "}
                <span className="text-accent font-semibold">Angular/TypeScript</span>, optimized with{" "}
                <span className="text-accent font-semibold">RabbitMQ</span>,{" "}
                <span className="text-accent font-semibold">Redis</span>, and{" "}
                <span className="text-accent font-semibold">SQL/NoSQL.</span>
            </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 px-4"
          >
            <Button
              size="lg"
              onClick={() => handleClick("#projects")}
              className="group bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white border-0 shadow-lg shadow-primary/25 w-full sm:w-auto"
            >
              View Projects
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => handleClick("#contact")}
              className="border-primary/50 hover:bg-primary/10 hover:border-primary w-full sm:w-auto"
            >
              Contact Me
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex gap-4 justify-center px-4"
          >
            <a
              href="https://github.com/victorcodedev"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-surface/50 backdrop-blur-sm border border-primary/20 hover:border-primary/50 hover:bg-surface/80 transition-all hover:scale-105"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/victorfigueiredocode/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-surface/50 backdrop-blur-sm border border-primary/20 hover:border-primary/50 hover:bg-surface/80 transition-all hover:scale-105"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:victor.raphael.figueiredo@gmail.com"
              className="p-3 rounded-lg bg-surface/50 backdrop-blur-sm border border-primary/20 hover:border-primary/50 hover:bg-surface/80 transition-all hover:scale-105"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Skip to content link for accessibility */}
      <a
        href="#technologies"
        className="sr-only focus:not-sr-only focus:absolute focus:top-20 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md"
      >
        Skip to content
      </a>
    </section>
  )
}

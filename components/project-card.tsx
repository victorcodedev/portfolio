"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import type { Project } from "@/data/projects"

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group h-full"
    >
      <Card className="h-full bg-surface/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all overflow-hidden hover:shadow-xl hover:shadow-primary/10 flex flex-col">
        <div className="relative h-48 sm:h-56 overflow-hidden flex-shrink-0">
          <Image
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
          {project.status && (
            <Badge className="absolute top-3 right-3 bg-accent/90 backdrop-blur-sm">{project.status}</Badge>
          )}
        </div>

        <CardHeader className="flex-grow">
          <CardTitle className="text-lg sm:text-xl group-hover:text-primary transition-colors">
            {project.title}
          </CardTitle>
          <CardDescription className="text-muted-foreground leading-relaxed text-sm">
            {project.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex-shrink-0">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-xs">
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>

        <CardFooter className="gap-2 flex-shrink-0">
          {project.github && (
            <Button
              variant="outline"
              size="sm"
              asChild
              className="flex-1 border-primary/30 hover:bg-primary/10 hover:border-primary bg-transparent text-xs sm:text-sm"
            >
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Github className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                Code
              </a>
            </Button>
          )}
          {project.demo && (
            <Button
              size="sm"
              asChild
              className="flex-1 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-xs sm:text-sm"
            >
              <a href={project.demo} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                Demo
              </a>
            </Button>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  )
}

"use client"

import { motion } from "framer-motion"
import { technologies } from "@/data/technologies"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"

export function TechMarquee() {
  return (
    <section id="technologies" className="py-20 relative overflow-x-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Technologies & Tools
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-balance">
            Building scalable applications with modern technologies
          </p>
        </motion.div>

        <TooltipProvider>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="group"
              >
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="h-full min-w-0 p-4 md:p-6 rounded-lg bg-surface/50 backdrop-blur-sm border border-primary/20 hover:border-primary/50 hover:bg-surface/80 transition-all cursor-pointer hover:shadow-lg hover:shadow-primary/10">
                      <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 min-w-0">
                        <div className="text-2xl md:text-3xl flex-shrink-0">{tech.icon}</div>
                        <div className="flex flex-col items-center sm:items-start gap-1 min-w-0 w-full">
                          <h3 className="font-semibold text-foreground text-sm md:text-base truncate w-full text-center sm:text-left">
                            {tech.name}
                          </h3>
                          <Badge variant="secondary" className="text-xs flex-shrink-0">
                            {tech.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="max-w-xs">
                    <p className="text-sm">{tech.description}</p>
                  </TooltipContent>
                </Tooltip>
              </motion.div>
            ))}
          </div>
        </TooltipProvider>
      </div>
    </section>
  )
}

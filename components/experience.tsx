"use client"

import { motion } from "framer-motion"
import { experiences } from "@/data/experiences"
import { Badge } from "@/components/ui/badge"

export function Experience() {
  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-balance">
            My professional journey in software development
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <div className="absolute left-2 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className={`relative mb-12 pl-8 md:pl-0 ${
                  index % 2 === 0 ? "md:pr-[calc(50%+2rem)]" : "md:pl-[calc(50%+2rem)]"
                }`}
              >
                <div className="absolute left-0 md:left-1/2 top-2 w-4 h-4 -ml-2 rounded-full bg-primary border-4 border-background shadow-lg shadow-primary/50" />

                <div className="p-4 sm:p-6 rounded-lg bg-surface/50 backdrop-blur-sm border border-primary/20 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
                  <div className="flex flex-col gap-2 mb-3">
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">{exp.role}</h3>
                    <Badge variant="outline" className="w-fit border-primary/50 text-xs">
                      {exp.period}
                    </Badge>
                  </div>
                  <p className="text-accent font-semibold mb-3 text-sm sm:text-base">{exp.company}</p>
                  <ul className="space-y-2 text-muted-foreground text-sm leading-relaxed">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-primary mt-1 flex-shrink-0">▹</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

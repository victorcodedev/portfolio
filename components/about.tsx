"use client"

import { motion } from "framer-motion"
import { Code2, Database, Server, Zap } from "lucide-react"

const highlights = [
    {
        icon: Server,
        title: "Fullstack Engineering",
        description: "Building scalable services with Java/Spring Boot and modern frontends with Angular/TypeScript",
    },
    {
        icon: Database,
        title: "Data & Integration",
        description: "Query optimization, data modeling (SQL/NoSQL), messaging with RabbitMQ, and caching with Redis",
    },
    {
        icon: Code2,
        title: "Architecture & Quality",
        description: "Clean code, SOLID, and patterns (Command, Factory) for low coupling and high cohesion",
    },
    {
        icon: Zap,
        title: "Performance & Observability",
        description: "42.3% throughput improvement in a multi‑cloud billing system with metrics via Prometheus/Grafana",
    },
]

export function About() {
    return (
        <section className="py-20 relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">About Me</span>
                    </h2>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="p-6 sm:p-8 rounded-lg bg-surface/50 backdrop-blur-sm border border-primary/20 mb-12"
                    >
                        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4">
                            Fullstack developer focused on building and modernizing robust, scalable systems—combining Java (Spring Boot) on the backend with Angular (TypeScript) on the frontend to deliver reliable, business‑critical software.
                        </p>
                        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4">
                            Hands‑on experience with messaging (RabbitMQ), caching (Redis), and SQL/NoSQL databases, applying SOLID and design patterns like Command and Factory to achieve low coupling, high cohesion, and maintainable codebases.
                        </p>
                        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                            Recently contributed to a multi‑cloud billing platform (AWS, Azure, Huawei, Oracle), migrating the frontend to Angular 18/TypeScript and optimizing legacy Spring Boot services—resulting in a 42.3% improvement in processing throughput and a more sustainable codebase.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        {highlights.map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                                whileHover={{ scale: 1.02 }}
                                className="p-5 sm:p-6 rounded-lg bg-surface/50 backdrop-blur-sm border border-primary/20 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
                            >
                                <item.icon className="h-7 w-7 sm:h-8 sm:w-8 text-primary mb-3" />
                                <h3 className="text-lg sm:text-xl font-bold mb-2 text-foreground">{item.title}</h3>
                                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

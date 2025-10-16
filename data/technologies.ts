export interface Technology {
    name: string
    icon: string
    category: string
    description: string
}

export const technologies: Technology[] = [
    // Languages
    { name: "Java", icon: "☕", category: "Language", description: "Enterprise language for high‑performance backend services" },
    { name: "TypeScript", icon: "🔷", category: "Language", description: "Typed superset of JavaScript for safer large‑scale apps" },
    { name: "JavaScript", icon: "🟨", category: "Language", description: "Ubiquitous language for web and Node.js runtime" },
    { name: "Python", icon: "🐍", category: "Language", description: "General‑purpose language for scripting and automation" },
    { name: "C#", icon: "🎯", category: "Language", description: "Modern, object‑oriented language for .NET ecosystems" },

    // Runtimes
    { name: "Node.js", icon: "🟢", category: "Runtime", description: "Event‑driven runtime for building scalable network apps" },

    // Frameworks
    { name: "Spring Boot", icon: "🍃", category: "Framework", description: "Opinionated Java framework for production‑ready services" },
    { name: "Express", icon: "🚏", category: "Framework", description: "Minimalist Node.js framework for HTTP APIs" },
    { name: "Angular", icon: "🅰️", category: "Framework", description: "Component‑based framework for enterprise frontends" },

    // Messaging & Caching
    { name: "RabbitMQ", icon: "🐇", category: "Messaging", description: "AMQP message broker for async and resilient workflows" },
    { name: "Redis", icon: "🔴", category: "Cache", description: "In‑memory datastore for caching, queues, and locks" },

    // Databases
    { name: "SQL", icon: "🧮", category: "Database", description: "Relational querying for structured data and ACID flows" },
    { name: "MongoDB", icon: "🍃", category: "Database", description: "Document‑oriented NoSQL database for flexible schemas" },

    // Storage
    { name: "MinIO", icon: "🗄️", category: "Storage", description: "S3‑compatible object storage for on‑prem and edge" },

    // Monitoring
    { name: "Prometheus", icon: "📈", category: "Monitoring", description: "Time‑series monitoring and metrics collection" },
    { name: "Grafana", icon: "📊", category: "Monitoring", description: "Visualization and dashboards for observability data" },

    // Web/UI
    { name: "HTML5", icon: "🧩", category: "Web", description: "Semantic markup foundation for the modern web" },
    { name: "CSS3", icon: "🎨", category: "Web", description: "Styling language for responsive, accessible UIs" },
    { name: "Bootstrap", icon: "🅱️", category: "Web", description: "UI toolkit with grid, components, and utilities" },
    { name: "TailwindCSS", icon: "🌬️", category: "Web", description: "Utility‑first CSS for rapid, consistent styling" },

    // DevOps
    { name: "Docker", icon: "🐳", category: "DevOps", description: "Container platform for reproducible builds and deploys" },
]
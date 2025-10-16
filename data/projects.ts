export interface Project {
  id: string
  title: string
  description: string
  image: string
  technologies: string[]
  github?: string
  demo?: string
  status?: string
}

export const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce API",
    description:
      "Scalable REST API for e-commerce platform with payment integration, inventory management, and order processing.",
    image: "/modern-ecommerce-dashboard.png",
    technologies: ["NestJS", "PostgreSQL", "Redis", "Stripe"],
    github: "https://github.com",
    demo: "https://demo.example.com",
    status: "Production",
  },
  {
    id: "2",
    title: "Real-time Chat Service",
    description:
      "WebSocket-based chat application with message persistence, user presence, and file sharing capabilities.",
    image: "/chat-application-interface.png",
    technologies: ["Node.js", "Socket.io", "MongoDB", "Redis"],
    github: "https://github.com",
    demo: "https://demo.example.com",
  },
  {
    id: "3",
    title: "Microservices Platform",
    description: "Distributed system architecture with service discovery, API gateway, and event-driven communication.",
    image: "/microservices-architecture.png",
    technologies: ["Spring Boot", "Kafka", "Docker", "Kubernetes"],
    github: "https://github.com",
  },
  {
    id: "4",
    title: "Authentication Service",
    description:
      "OAuth2 and JWT-based authentication system with role-based access control and multi-factor authentication.",
    image: "/security-authentication-system.jpg",
    technologies: ["NestJS", "PostgreSQL", "Redis", "Passport"],
    github: "https://github.com",
    demo: "https://demo.example.com",
    status: "Active",
  },
  {
    id: "5",
    title: "Analytics Dashboard API",
    description: "High-performance API for processing and aggregating large datasets with real-time analytics.",
    image: "/analytics-dashboard-charts.png",
    technologies: ["Node.js", "TimescaleDB", "GraphQL", "Redis"],
    github: "https://github.com",
  },
  {
    id: "6",
    title: "Task Management System",
    description: "Project management API with task scheduling, team collaboration, and progress tracking features.",
    image: "/project-management-kanban-board.png",
    technologies: ["Spring Boot", "PostgreSQL", "RabbitMQ", "Docker"],
    github: "https://github.com",
    demo: "https://demo.example.com",
  },
  {
    id: "7",
    title: "File Storage Service",
    description: "Cloud-based file storage with encryption, versioning, and CDN integration for fast delivery.",
    image: "/cloud-storage-interface.jpg",
    technologies: ["NestJS", "AWS S3", "PostgreSQL", "Redis"],
    github: "https://github.com",
  },
  {
    id: "8",
    title: "Notification Service",
    description:
      "Multi-channel notification system supporting email, SMS, and push notifications with template management.",
    image: "/notification-system-interface.jpg",
    technologies: ["Node.js", "MongoDB", "Redis", "SendGrid"],
    github: "https://github.com",
    status: "Beta",
  },
]

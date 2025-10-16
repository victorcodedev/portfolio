export interface Experience {
  company: string
  role: string
  period: string
  responsibilities: string[]
}

export const experiences: Experience[] = [
    {
        company: "Claro S/A",
        role: "Software Developer",
        period: "2024 - Present Moment",
        responsibilities: [
            "Develop and modernize scalable enterprise systems using Java (Spring Boot) and Angular (TypeScript)",
            "Apply software architecture best practices, SOLID principles, and design patterns to ensure maintainable codebases",
            "Implement messaging and caching solutions with RabbitMQ and Redis for high-performance distributed systems",
            "Optimize backend performance and database queries across SQL/NoSQL environments, achieving over 40% performance improvement in a multicloud billing project (AWS, Azure, Huawei, Oracle)",
            "Collaborate closely with multidisciplinary teams to enhance software reliability, scalability, and innovation",
        ],
    },
]

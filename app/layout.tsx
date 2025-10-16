import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Software Developer Portfolio | Backend Specialist",
  description:
    "Backend developer specializing in TypeScript, NestJS, Java/Spring Boot, and PostgreSQL. Building scalable, high-performance systems.",
  keywords: ["software developer", "backend developer", "TypeScript", "NestJS", "Java", "Spring Boot", "PostgreSQL"],
  authors: [{ name: "Software Developer" }],
  openGraph: {
    title: "Software Developer Portfolio",
    description: "Backend specialist crafting robust systems with modern technologies",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        <Toaster />
      </body>
    </html>
  )
}

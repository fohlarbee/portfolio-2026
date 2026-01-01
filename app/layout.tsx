import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Olanrewaju Samuel Folaranmi | Backend-Focused Full-Stack Engineer',
  description: 'Backend-focused Full-Stack Engineer with 4.5+ years of experience building and scaling production fintech and SaaS applications. Expert in JavaScript, TypeScript, Golang, Node.js, and NestJS.',
  keywords: ['Backend Engineer', 'Full-Stack Engineer', 'Fintech Engineer', 'Node.js', 'Golang', 'TypeScript', 'NestJS', 'React', 'Next.js', 'Software Engineer', 'Nigeria'],
  authors: [{ name: 'Olanrewaju Samuel Folaranmi' }],
  openGraph: {
    title: 'Olanrewaju Samuel Folaranmi | Backend-Focused Full-Stack Engineer',
    description: 'Backend-focused Full-Stack Engineer with 4.5+ years of experience building and scaling production fintech and SaaS applications.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}


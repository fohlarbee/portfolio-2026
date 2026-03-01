import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Olanrewaju Samuel Folaranmi | AI Engineer & Full-Stack Developer',
  description: 'Building LLM-powered products, autonomous AI agents, and RAG systems. Full-Stack Engineer specialising in Python, Golang, LangChain, and LangGraph.',
  keywords: ['AI Engineer', 'Full-Stack Developer', 'LangChain', 'LangGraph', 'RAG', 'Python', 'Golang', 'Node.js', 'TypeScript', 'React', 'Next.js', 'Software Engineer', 'Nigeria'],
  authors: [{ name: 'Olanrewaju Samuel Folaranmi' }],
  openGraph: {
    title: 'Olanrewaju Samuel Folaranmi | AI Engineer & Full-Stack Developer',
    description: 'Building LLM-powered products, autonomous AI agents, and RAG systems. Full-Stack Engineer specialising in Python, Golang, LangChain, and LangGraph.',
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


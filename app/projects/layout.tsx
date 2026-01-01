import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects | Olanrewaju Samuel Folaranmi',
  description: 'Explore production applications built by Olanrewaju Samuel Folaranmi - fintech solutions, AI-powered tools, and mobile applications.',
  keywords: ['Projects', 'Portfolio', 'Fintech', 'Mobile Apps', 'AI Tools', 'Web Applications'],
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}


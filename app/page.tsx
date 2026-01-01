import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Education from '@/components/Education'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import portfolioData from '@/data/portfolio.json'

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen text-neutral-900 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-24">
          <Hero data={portfolioData} />
          <About summary={portfolioData.summary} />
          <Skills skills={portfolioData.skills} />
          <Experience experiences={portfolioData.work_experience} />
          <Education education={portfolioData.education} certifications={portfolioData.certifications} />
          <Contact personalInfo={portfolioData.personal_info} />
          <Footer personalInfo={portfolioData.personal_info} />
        </div>
      </main>
    </>
  )
}


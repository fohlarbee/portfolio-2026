import Navigation from '@/components/Navigation';
import ProjectCard from '@/components/ProjectCard';
import Footer from '@/components/Footer';
import projectsData from '@/data/projects.json';
import portfolioData from '@/data/portfolio.json';

export default function ProjectsPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen text-neutral-900 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-24">
          <div className="mb-12 sm:mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-neutral-900 tracking-tight">
              Projects
            </h1>
            <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl">
              A collection of production applications I've built, from fintech solutions to AI-powered tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 auto-rows-fr">
            {projectsData.projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
        <Footer personalInfo={portfolioData.personal_info} />
      </main>
    </>
  );
}


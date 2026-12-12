import { useState } from 'react';
import { HeroSection } from './sections/HeroSection';
import { PortfolioShowcaseSection } from './sections/PortfolioShowcaseSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { ProjectsSection, type ProjectItem } from './sections/ProjectsSection';
import { ContactModal } from './components/ContactModal';
import { ProjectModal } from './components/ProjectModal';

export function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <main
      className="bg-[#F7F7F4] text-[#111111] min-h-screen font-sans"
      style={{ overflowX: 'clip' }}
    >
      <HeroSection onOpenContact={() => setContactOpen(true)} />
      <PortfolioShowcaseSection onOpenContact={() => setContactOpen(true)} />
      <AboutSection onOpenContact={() => setContactOpen(true)} />
      <ServicesSection onOpenContact={() => setContactOpen(true)} />
      <ProjectsSection
        onSelectProject={setSelectedProject}
        onOpenContact={() => setContactOpen(true)}
      />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}

export default App;

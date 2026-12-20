import { useState } from 'react';
import type { ProjectItem } from './data/portfolioData';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { ContactModal } from './components/ContactModal';
import { ProjectLightbox } from './components/ProjectLightbox';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactService, setContactService] = useState<string | undefined>(
    undefined
  );
  const [activeProject, setActiveProject] = useState<{
    project: ProjectItem;
    imageIndex: number;
  } | null>(null);

  const handleOpenContact = (service?: string) => {
    setContactService(service);
    setContactOpen(true);
  };

  const handleSelectProject = (project: ProjectItem, imageIndex = 0) => {
    setActiveProject({ project, imageIndex });
  };

  const handleInquireSimilar = (project: ProjectItem) => {
    setActiveProject(null);
    handleOpenContact(
      project.id === 'autom-studio'
        ? 'Automação com IA'
        : 'Dashboards e Sistemas'
    );
  };

  return (
    <main
      className="min-h-screen w-full bg-[#09090B] text-[#FAFAFA]"
      style={{ overflowX: 'clip' }}
    >
      <HeroSection onContactClick={() => handleOpenContact()} />
      <MarqueeSection />
      <AboutSection onContactClick={() => handleOpenContact()} />
      <SkillsSection />
      <ServicesSection onContactClick={() => handleOpenContact()} />
      <ProjectsSection onSelectProject={handleSelectProject} />
      <ContactSection onContactClick={() => handleOpenContact()} />

      <ContactModal
        isOpen={contactOpen}
        initialService={contactService}
        onClose={() => setContactOpen(false)}
      />

      <ProjectLightbox
        project={activeProject?.project ?? null}
        initialImageIndex={activeProject?.imageIndex ?? 0}
        onClose={() => setActiveProject(null)}
        onInquireSimilar={handleInquireSimilar}
      />
    </main>
  );
}

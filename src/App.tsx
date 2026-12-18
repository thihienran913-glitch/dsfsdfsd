import { useState } from 'react';
import { AmbientCanvas } from './components/AmbientCanvas';
import { ArchitectDossier } from './components/ArchitectDossier';
import { ContactFooter } from './components/ContactFooter';
import { EndfieldShowcase } from './components/EndfieldShowcase';
import { HeroSection } from './components/HeroSection';
import { InquiryModal } from './components/InquiryModal';
import { Navbar } from './components/Navbar';
import { ProjectLightboxModal } from './components/ProjectLightboxModal';
import { TacticalCursor } from './components/TacticalCursor';
import { ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  const handleExploreWorks = () => {
    const target = document.getElementById('du-an');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="relative min-h-screen bg-[#F1F2EE] text-[#111214] flex flex-col">
      <AmbientCanvas />
      <TacticalCursor />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar onOpenInquiry={() => setIsInquiryOpen(true)} />

        <main className="flex-1">
          {/* 1. Trang Giới thiệu */}
          <HeroSection
            onExploreWorks={handleExploreWorks}
            onOpenInquiry={() => setIsInquiryOpen(true)}
          />

          {/* 2. Trang Dự án (6 bài tập hoàn thành) */}
          <EndfieldShowcase onSelectProject={setSelectedProject} />

          {/* 3. Trang Tổng kết */}
          <ArchitectDossier />
        </main>

        <ContactFooter onOpenInquiry={() => setIsInquiryOpen(true)} />
      </div>

      {/* Interactive Modals */}
      <ProjectLightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <InquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
      />
    </div>
  );
}

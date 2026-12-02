import { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ContactModal from './components/ContactModal';
import QrModal from './components/QrModal';
import { ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [messageOpen, setMessageOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0e0a0b] text-[#eadbc8] flex flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ContactSection
            onOpenMessage={() => setMessageOpen(true)}
            onOpenQr={() => setQrOpen(true)}
          />
        </main>
        <Footer />

        <AnimatePresence>
          {selectedProject && (
            <ProjectModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {messageOpen && (
            <ContactModal
              open={messageOpen}
              onClose={() => setMessageOpen(false)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {qrOpen && (
            <QrModal
              open={qrOpen}
              onClose={() => setQrOpen(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

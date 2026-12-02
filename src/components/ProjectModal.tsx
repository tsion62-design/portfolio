import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Monitor, Smartphone, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0e0a0b]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-[#160f11] text-[#eadbc8] border border-[#3a2429] p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#2b1a1f]">
          <div>
            <p className="font-mono text-xs text-[#b5a397] mb-1">
              {project.number} · {project.subtitle} · {project.year}
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-3xl font-semibold tracking-tight"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="w-9 h-9 inline-flex items-center justify-center border border-[#3a2429] text-[#eadbc8] hover:bg-[#eadbc8] hover:text-[#0e0a0b] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-6 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-[#b5a397]">UI Viewport</span>
            <div className="inline-flex items-center gap-1 bg-[#0e0a0b] p-1 border border-[#2b1a1f]">
              <button
                type="button"
                onClick={() => setViewportMode('desktop')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono cursor-pointer transition-colors ${
                  viewportMode === 'desktop'
                    ? 'bg-[#eadbc8] text-[#0e0a0b]'
                    : 'text-[#b5a397] hover:text-[#eadbc8]'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setViewportMode('mobile')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono cursor-pointer transition-colors ${
                  viewportMode === 'mobile'
                    ? 'bg-[#eadbc8] text-[#0e0a0b]'
                    : 'text-[#b5a397] hover:text-[#eadbc8]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                Mobile
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <div
              style={{
                background: `linear-gradient(135deg, ${project.palette[0]} 0%, ${project.palette[1]} 100%)`,
              }}
              className={`border border-[#3a2429] p-7 transition-all duration-300 flex flex-col justify-between min-h-[240px] ${
                viewportMode === 'mobile' ? 'w-[270px]' : 'w-full'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-[#eadbc8]/70">
                <span>{project.client}</span>
                <span>{project.year}</span>
              </div>

              <div className="my-6">
                <p className="font-display text-3xl font-semibold text-[#eadbc8] leading-tight">
                  {project.previewHeadline}
                </p>
                <p className="text-xs text-[#eadbc8]/75 mt-2">{project.previewSubtext}</p>
              </div>

              <div className="flex items-center gap-3 text-[11px] font-mono text-[#eadbc8]/80">
                {project.tags.join(' · ')}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

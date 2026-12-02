import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'branding', label: 'Branding' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'landing', label: 'Landing' },
];

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="bg-[#0e0a0b] text-[#eadbc8] border-b border-[#2b1a1f]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="border border-[#2b1a1f] bg-[#130d0f]">
          {/* Section Header Row */}
          <div className="px-5 sm:px-6 py-4 border-b border-[#2b1a1f] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#eadbc8]">
              <span>Selected Projects</span>
              <span className="text-[#9e4250]" aria-hidden="true">
                ✦
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-1 bg-[#0e0a0b] p-0.5 border border-[#2b1a1f]">
                {FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFilter(opt.id)}
                    className={`px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                      filter === opt.id
                        ? 'bg-[#eadbc8] text-[#0e0a0b]'
                        : 'text-[#b5a397] hover:text-[#eadbc8]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setFilter('all')}
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#b5a397] hover:text-[#eadbc8] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 3-Column Hairline-Divided Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#2b1a1f]">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="p-5 sm:p-6 flex flex-col justify-between gap-4 group"
              >
                <div>
                  <div className="flex items-baseline gap-2.5 mb-3">
                    <span className="font-mono text-sm text-[#b5a397] tabular-nums">
                      {project.number}
                    </span>
                    <div>
                      <h3 className="font-mono text-xs sm:text-sm uppercase tracking-wider text-[#eadbc8]">
                        {project.title}
                      </h3>
                      <p className="text-[11px] text-[#b5a397] mt-0.5">{project.subtitle}</p>
                    </div>
                  </div>

                  {/* Miniature Browser Preview Frame */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    style={{
                      background: `linear-gradient(150deg, ${project.palette[0]} 0%, ${project.palette[1]} 100%)`,
                    }}
                    className="w-full h-52 border border-[#2b1a1f] p-5 text-left flex flex-col justify-between overflow-hidden cursor-pointer hover:border-[#9e4250] transition-colors focus-visible:outline-2 focus-visible:outline-[#eadbc8]"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#eadbc8]/55 border-b border-[#eadbc8]/10 pb-2">
                      <span>{project.client}</span>
                      <span>{project.year}</span>
                    </div>

                    <div className="my-auto">
                      <p className="font-display text-2xl font-medium leading-[1.08] text-[#eadbc8] transition-transform duration-300 group-hover:translate-x-1">
                        {project.previewHeadline}
                      </p>
                      <p className="text-[11px] text-[#eadbc8]/70 mt-1.5">
                        {project.previewSubtext}
                      </p>
                    </div>

                    <div className="h-2 w-2/3 border-t border-[#eadbc8]/20 pt-2 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-[#eadbc8]/40 inline-block" />
                      <span className="w-8 h-1 bg-[#eadbc8]/25 inline-block" />
                    </div>
                  </button>
                </div>

                {/* Unboxed Clean Metadata */}
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#b5a397]">
                  {project.tags.join(' · ')}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

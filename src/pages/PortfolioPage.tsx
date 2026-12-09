import React, { useState } from 'react';
import { projectsData } from '../data/siteData';
import { ProjectModal } from '../components/ProjectModal';
import type { ProjectItem } from '../types';
import { ArrowRight, Filter } from 'lucide-react';

interface PortfolioPageProps {
  onOpenContactModal: (service?: string) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onOpenContactModal }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories = ['All', ...Array.from(new Set(projectsData.map((p) => p.category)))];

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-section-alt pb-24 pt-16 text-left">
      <header className="bg-section-alt text-heading">
        <div className="page-container py-14 sm:py-20">
          <span className="mb-3 block font-mono text-[11px] font-bold uppercase tracking-[0.2em] ">
            VERIFIED DEPLOYMENTS
          </span>
          <h1 className="mb-4 font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Production <span className="text-accent">Case Studies.</span>
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-body sm:text-base">
            Live platforms and digital systems built for commerce, clean energy, and everyday operations.
          </p>
        </div>
      </header>

      <div className="page-container py-10 sm:py-14">
        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10">
          <span className="flex items-center gap-1.5 text-xs mr-2 text-body">
            <Filter className="w-3.5 h-3.5" />
            Filter:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-navy text-white'
                  : 'border border-divider bg-card text-body hover:border-accent hover:text-accent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid of Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between border border-divider bg-card p-5 transition-colors hover:border-accent"
            >
              <div className="relative mb-5 aspect-21/10 w-full overflow-hidden bg-slate-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="border border-accent/30 bg-accent/10 px-3 py-0.5 text-[11px] font-semibold text-heading">
                    {project.tag}
                  </span>
                  <span className="text-xs font-semibold text-muted">
                    {project.category}
                  </span>
                </div>
                <h3 className="mb-2 font-heading text-xl font-bold text-heading transition-colors group-hover:text-accent">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-body leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`View ${project.title} case study`}
                className="flex items-center justify-between border-t border-divider pt-4 text-left text-xs font-semibold text-body"
              >
                <span>View case study</span>
                <span className="flex h-7 w-7 items-center justify-center bg-accent text-white transition-colors group-hover:bg-navy">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </article>
          ))}
        </div>

      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={() => {
          setSelectedProject(null);
          onOpenContactModal('web-dev');
        }}
      />

    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data/siteData';

const [featuredProject] = projectsData;
const supportingProjects = projectsData.slice(1);

export const WorkSection: React.FC = () => (
  <section id="portfolio" className="scroll-mt-24 bg-section-alt py-16 text-heading sm:py-20">
    <div className="page-container">
      <div className="mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="section-eyebrow font-mono text-accent">
            SELECTED PROJECTS
          </span>
          <h2 className="font-heading text-5xl font-bold leading-none tracking-tight text-heading sm:text-6xl lg:text-7xl">
            Selected <span className="text-accent">Work.</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-body sm:text-right">
          Real platforms, products, and connected systems built for everyday use.
        </p>
      </div>

      {featuredProject && (
        <article className="grid grid-cols-1 border border-divider bg-card text-heading shadow-sm lg:grid-cols-12">
          <div className="relative aspect-21/10 overflow-hidden bg-dark-panel lg:col-span-7">
            <img
              src={featuredProject.image}
              alt={featuredProject.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute left-4 top-4 bg-navy px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white">
              Featured project
            </span>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5 lg:p-10">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
                {featuredProject.category}
              </span>
              <h3 className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl">
                {featuredProject.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-body sm:text-base">
                {featuredProject.description}
              </p>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-divider pt-4">
              <span className="text-xs font-semibold text-muted">
                {featuredProject.tag}
              </span>
              <Link
                to="/portfolio"
                aria-label={`View ${featuredProject.title} and other projects`}
                className="inline-flex items-center gap-2 text-sm font-bold text-heading underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
              >
                Browse case studies
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {supportingProjects.length > 0 && (
        <div className="mt-1 grid grid-cols-1 gap-px bg-divider sm:grid-cols-2 lg:grid-cols-3">
          {supportingProjects.map((project) => (
            <article key={project.id} className="bg-card p-4 text-heading sm:p-5">
              <div className="mb-5 aspect-video overflow-hidden bg-section-alt">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
                {project.category}
              </span>
              <h3 className="mt-2 font-heading text-lg font-bold leading-snug sm:text-xl">
                {project.title}
              </h3>
            </article>
          ))}
        </div>
      )}

      <div className="mt-8 flex justify-end">
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 text-sm font-bold text-heading transition-colors hover:text-accent"
        >
          Explore all work
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </div>
  </section>
);

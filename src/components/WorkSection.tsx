import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data/siteData';

const [featuredProject] = projectsData;
const supportingProjects = projectsData.slice(1);

export const WorkSection: React.FC = () => (
  <section id="portfolio" className="scroll-mt-24 bg-brand-crimson py-16 text-white sm:py-20">
    <div className="page-container">
      <div className="mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="section-eyebrow font-mono text-brand-obsidian">
            SELECTED PROJECTS
          </span>
          <h2 className="font-heading text-5xl font-bold leading-none tracking-tight text-white sm:text-6xl lg:text-7xl">
            Selected <span className="text-brand-obsidian">Work.</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed sm:text-right">
          Real platforms, products, and connected systems built for everyday use.
        </p>
      </div>

      {featuredProject && (
        <article className="grid grid-cols-1 border border-white/50 bg-white text-brand-obsidian lg:grid-cols-12">
          <div className="relative aspect-21/10 overflow-hidden bg-brand-obsidian lg:col-span-7">
            <img
              src={featuredProject.image}
              alt={featuredProject.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute left-4 top-4 bg-brand-obsidian px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white">
              Featured project
            </span>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5 lg:p-10">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-obsidian">
                {featuredProject.category}
              </span>
              <h3 className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl">
                {featuredProject.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                {featuredProject.description}
              </p>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-4">
              <span className="text-xs font-semibold text-slate-600">
                {featuredProject.tag}
              </span>
              <Link
                to="/portfolio"
                aria-label={`View ${featuredProject.title} and other projects`}
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-obsidian underline decoration-brand-crimson decoration-2 underline-offset-4 hover:decoration-brand-obsidian"
              >
                Browse case studies
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {supportingProjects.length > 0 && (
        <div className="mt-1 grid grid-cols-1 gap-px bg-brand-obsidian/30 sm:grid-cols-2 lg:grid-cols-3">
          {supportingProjects.map((project) => (
            <article key={project.id} className="bg-white p-4 text-brand-obsidian sm:p-5">
              <div className="mb-5 aspect-video overflow-hidden bg-slate-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-obsidian">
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
          className="inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-brand-obsidian"
        >
          Explore all work
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </div>
  </section>
);

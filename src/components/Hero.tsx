import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const HeroGlobeExperience = React.lazy(() =>
  import('./hero-globe/HeroGlobeExperience').then((module) => ({
    default: module.HeroGlobeExperience,
  })),
);

interface HeroProps {
  onStartProject?: () => void;
  onViewWork?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartProject, onViewWork }) => (
  <section id="hero" className="scroll-mt-24 bg-page py-24 text-heading sm:py-28">
    <div className="page-container">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col items-start text-left lg:col-span-6">

          <h1 className="mb-6 max-w-3xl text-5xl font-black leading-[0.98] tracking-tight text-brand-navy sm:text-6xl lg:text-7xl">
            Building Connected
            <span className="block text-accent">Technology.</span>
          </h1>

          <p className="mb-8 max-w-xl text-base leading-relaxed text-body sm:text-lg">
            Software, AI, IoT, and embedded systems—engineered together to solve real-world challenges.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center gap-3 bg-cta px-6 py-4 text-xs font-bold uppercase tracking-wider text-cta-text transition-colors hover:bg-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Start a project
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onViewWork}
              className="inline-flex items-center gap-3 border border-navy px-6 py-4 text-xs font-bold uppercase tracking-wider text-heading transition-colors hover:bg-soft-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Explore selected work
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          <ul
            aria-label="Technology capabilities"
            className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-brand-navy/25 pt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-navy"
          >
            <li>Software</li>
            <li>Artificial intelligence</li>
            <li>IoT &amp; embedded systems</li>
          </ul>
        </div>

        <div className="mx-auto w-full max-w-xl lg:col-span-6">
          <React.Suspense
            fallback={
              <div className="mx-auto flex aspect-square w-full max-w-[560px] items-center justify-center">
                <img
                  src="/images/earth-daymap.jpg"
                  alt="Geographically accurate Earth texture"
                  className="aspect-square w-[58%] rounded-full border border-sky-300/50 object-cover shadow-[0_0_40px_rgba(74,181,232,0.2)]"
                />
              </div>
            }
          >
            <HeroGlobeExperience onStartProject={onStartProject} />
          </React.Suspense>
        </div>
      </div>
    </div>
  </section>
);

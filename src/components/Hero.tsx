import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface HeroProps {
  onStartProject?: () => void;
  onViewWork?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartProject, onViewWork }) => (
  <section id="hero" className="scroll-mt-24 bg-brand-gold py-24 text-brand-navy sm:py-28">
    <div className="page-container">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col items-start text-left lg:col-span-6">

          <h1 className="mb-6 max-w-3xl text-5xl font-black leading-[0.98] tracking-tight text-brand-navy sm:text-6xl lg:text-7xl">
            Building Connected
            <span className="block text-brand-obsidian">Technology.</span>
          </h1>

          <p className="mb-8 max-w-xl text-base leading-relaxed text-brand-navy sm:text-lg">
            Software, AI, IoT, and embedded systems—engineered together to solve real-world challenges.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center gap-3 bg-brand-navy px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-obsidian focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
            >
              Start a project
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onViewWork}
              className="inline-flex items-center gap-3 border border-brand-navy px-6 py-4 text-xs font-bold uppercase tracking-wider text-brand-navy transition-colors hover:bg-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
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

        <figure className="mx-auto w-full max-w-xl overflow-hidden rounded-3xl border-4 border-brand-navy bg-brand-navy lg:col-span-6">
          <img
            src="/images/starvoniq-brand.png"
            alt="StarVoniq emblem and wordmark surrounded by a connected star field"
            width={1100}
            height={950}
            loading="eager"
            className="block h-auto w-full"
          />
        </figure>
      </div>
    </div>
  </section>
);

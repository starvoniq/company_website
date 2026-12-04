import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface CtaBannerProps {
  onStartProject?: () => void;
  onExploreWork?: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onStartProject, onExploreWork }) => (
  <section className="bg-brand-obsidian py-16 text-white sm:py-20">
    <div className="page-container">
      <div className="grid grid-cols-1 items-end gap-8 border-y border-brand-gold/50 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8">
          <span className="section-eyebrow font-mono text-brand-gold">
            READY WHEN YOU ARE
          </span>
          <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Make the next move <span className="text-brand-gold">count.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Tell us what you need to change. We’ll shape a practical path from the first conversation to a working solution.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
          <button
            type="button"
            onClick={onStartProject}
            className="brand-button w-full justify-between px-6 py-4"
          >
            Start a project
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onExploreWork}
            className="inline-flex w-full items-center justify-between border border-white/40 px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
          >
            Explore selected work
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  </section>
);

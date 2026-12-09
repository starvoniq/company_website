import React from 'react';
import { Team } from './Team';

export const TeamSection: React.FC = () => {
  return (
    <section id="team" className="section-shell scroll-mt-24 overflow-hidden border-t-0 bg-section-alt">
      {/* Decorative dot matrix on right */}
      <div className="absolute top-1/3 right-6 hidden xl:grid grid-cols-6 gap-2 opacity-20 pointer-events-none">
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
        ))}
      </div>

      <div className="section-container z-10">
        
        {/* Header row */}
        <div className="mb-12 sm:mb-16">
          <span className="section-eyebrow">
            OUR TEAM
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-navy leading-tight">
            The Experts Behind <span className="text-brand-blue">StarVoniq.</span>
          </h2>
        </div>

        {/* 5 Member Cards Grid */}
        <Team />

      </div>
    </section>
  );
};

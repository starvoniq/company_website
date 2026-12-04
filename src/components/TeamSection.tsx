import React from 'react';
import { teamData } from '../data/siteData';

export const TeamSection: React.FC = () => {
  return (
    <section id="team" className="section-shell scroll-mt-24 overflow-hidden border-t-0 bg-brand-gold">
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {teamData.map((member) => (
            <div
              key={member.id}
              className="flex flex-col group text-left"
            >
              {/* Photo Frame with subtle rounded corners */}
              <div className="relative mb-4 aspect-square w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100 transition-colors group-hover:border-brand-blue">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Name & Role */}
              <h3 className="text-sm font-bold text-brand-navy leading-snug group-hover:text-brand-blue transition-colors">
                {member.name}
              </h3>
              <p className="text-[11px] font-semibold text-white mb-3">
                {member.role}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

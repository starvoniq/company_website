import React, { useState } from 'react';
import {
  Search,
  Compass,
  Palette,
  Terminal,
  CheckCircle2,
  Rocket,
  Headphones,
  Sparkles,
} from 'lucide-react';
import { processSteps } from '../data/siteData';

export const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(2);

  const getStepIcon = (index: number, isActive: boolean) => {
    const iconClass = `w-4 h-4 transition-all duration-300 ${
      isActive
        ? 'scale-110 text-brand-gold'
        : 'text-brand-cyan group-hover:text-brand-navy'
    }`;

    switch (index) {
      case 0:
        return <Search className={iconClass} />;
      case 1:
        return <Compass className={iconClass} />;
      case 2:
        return <Palette className={iconClass} />;
      case 3:
        return <Terminal className={iconClass} />;
      case 4:
        return <CheckCircle2 className={iconClass} />;
      case 5:
        return <Rocket className={iconClass} />;
      case 6:
        return <Headphones className={iconClass} />;
      default:
        return <Search className={iconClass} />;
    }
  };

  return (
    <section id="process" className="section-shell scroll-mt-24 overflow-hidden bg-brand-canvas">
      <div className="section-container">
        
        {/* Title area */}
        <div className="text-left mb-14">
          <div className="mb-3">
            <span className="section-eyebrow font-mono">
              DELIVERY LIFECYCLE
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-brand-navy leading-tight mb-3">
            From Architecture To <span className="text-brand-blue">Deployment.</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl font-normal leading-relaxed">
            A rigorous engineering roadmap ensuring transparent milestones, verified quality, and seamless operational handoffs.
          </p>
        </div>

        {/* Cosmic Constellation Stage with stars.jpg Backdrop */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-brand-navy p-6 sm:p-8 lg:p-10">
          {/* Cosmic Starfield Image Backdrop */}
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            <img 
              src="/images/stars.jpg" 
              alt="StarVoniq Constellation"
              className="w-full h-full object-cover opacity-65 mix-blend-screen scale-105 transform -translate-y-4"
            />
            <div className="absolute inset-0 bg-brand-navy/65" />
          </div>

          {/* Top Status Bar HUD */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4 mb-8">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-slate-300">
                STARVONIQ PIPELINE 7 CONSTELLATION NODES
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] font-mono text-brand-gold font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
              <span>PHASE 0{activeStep + 1}: {processSteps[activeStep].title.toUpperCase()}</span>
            </div>
          </div>

          {/* 7 Connected Steps Horizontal Timeline with Flow Beam */}
          <div className="relative z-10">
            {/* Glowing Animated Energy Beam (Desktop) */}
            <div className="pointer-events-none absolute left-[7.14%] right-[7.14%] top-[42px] z-0 hidden h-[2px] lg:block">
              {/* Base subtle guide line */}
              <div className="absolute inset-0 bg-white/15" />
              
              {/* Active completed glow line */}
              <div 
                className="absolute inset-y-0 left-0 bg-brand-gold transition-all duration-700 ease-out"
                style={{ width: `${(activeStep / (processSteps.length - 1)) * 100}%` }}
              />
              <div 
                className="absolute top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-brand-gold transition-all duration-700 ease-out"
                style={{
                  left: `${(activeStep / (processSteps.length - 1)) * 100}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              />
            </div>

            {/* Steps Grid */}
            <div
              role="group"
              aria-label="Delivery milestones"
              className="relative z-10 grid grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-4 lg:grid-cols-7"
            >
              {processSteps.map((step, idx) => {
                const isActive = idx === activeStep;

                return (
                  <button
                    type="button"
                    key={step.step}
                    aria-pressed={isActive}
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    onFocus={() => setActiveStep(idx)}
                    className={`group flex h-full w-full flex-col items-center rounded-2xl border p-3.5 text-center transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold ${
                      isActive
                        ? 'border-brand-gold bg-brand-gold'
                        : 'border-white/10 bg-white/[0.05] hover:border-brand-cyan/70 hover:bg-white/[0.10]'
                    }`}
                  >
                    {/* Node icon box with glowing aura when active */}
                    <div className="relative mb-3.5">
                      <div
                        className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border-2 transition-colors duration-300 ${
                          isActive
                            ? 'border-brand-navy bg-brand-navy'
                            : 'border-white/20 bg-brand-navy/80 group-hover:border-brand-cyan group-hover:bg-brand-cyan group-hover:scale-105'
                        }`}
                      >
                        {getStepIcon(idx, isActive)}
                      </div>
                    </div>

                    {/* Step number badge */}
                    <span 
                      className={`text-[10px] font-mono font-bold tracking-wider mb-1.5 transition-colors ${
                        isActive ? 'text-brand-navy' : 'text-slate-400 group-hover:text-brand-cyan'
                      }`}
                    >
                      PHASE 0{idx + 1}
                    </span>

                    {/* Title */}
                    <h3 
                      className={`text-xs sm:text-sm font-bold mb-1.5 transition-colors ${
                        isActive ? 'text-brand-navy' : 'text-slate-200 group-hover:text-white'
                      }`}
                    >
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className={`max-w-[140px] text-[11px] font-normal leading-relaxed transition-colors ${
                      isActive ? 'text-brand-navy' : 'text-slate-300 group-hover:text-white'
                    }`}>
                      {step.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};



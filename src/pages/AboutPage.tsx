import React from 'react';
import { MapPin, Target, CheckCircle2 } from 'lucide-react';
import { Team } from '../components/Team';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-page pt-32 pb-24 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Story & Vision Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-7">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-accent block mb-3">
              ABOUT STARVONIQ
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-navy tracking-tight leading-[1.08] mb-6">
              Building Connected Technology.
            </h1>
            <p className="text-body text-base leading-relaxed mb-4 font-normal">
              StarVoniq is a technology engineering and innovation company headquartered in Nairobi, Kenya. We design and engineer connected systems that bring together software architecture, data pipelines, artificial intelligence, Internet of Things (IoT), and embedded technologies to solve real-world problems.
            </p>
            <p className="text-body text-sm leading-relaxed mb-6 font-normal">
              By connecting physical sensors, digital platforms, data, and edge intelligence, we create practical, scalable solutions—from early architecture through global deployment.
            </p>
            
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-section-alt text-body text-xs font-mono border border-divider">
              <MapPin className="w-3.5 h-3.5 text-brand-blue shrink-0" />
              <span>HQ: Nairobi, Kenya • Global Distributed Engineering</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-8 rounded-2xl bg-card border border-divider relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10  blur-2xl pointer-events-none" />
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-5 h-5 text-brand-blue" />
                <h3 className="text-lg font-bold text-brand-navy">Our Mission</h3>
              </div>
              <p className="text-body text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                To make technology work together in useful ways—connecting devices, platforms, data, and intelligence to address real needs with secure, reliable systems, from idea to deployment.
              </p>

              <div className="space-y-2.5 pt-4 border-t border-divider">
                <div className="flex items-center gap-2 text-xs text-body">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>Obsession with Code Quality and Performance</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-body">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>Human-Centered, Intuitive Design</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-body">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>Reliable & Transparent Delivery Cycles</span>
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* Team Showcase */}
        <div>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent block mb-2">
              LEADERSHIP & ENGINEERING
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
              The Minds Behind StarVoniq
            </h2>
          </div>
          <Team />
        </div>

      </div>
    </div>
  );
};

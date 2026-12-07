import React from 'react';
import { ShieldCheck, Cpu, Layers, Zap } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: <Zap className="w-5 h-5 text-brand-blue" />,
      tag: 'ARCHITECTURE',
      title: 'Full-Stack Ecosystem',
      description: 'Unified hardware, cloud telemetry, software platforms, and data pipelines built as one cohesive system.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-brand-blue" />,
      tag: 'RESILIENCE',
      title: 'Enterprise Security',
      description: 'Zero-trust architecture, hardware-level encryption, and fault-tolerant cloud backbones by design.',
    },
    {
      icon: <Cpu className="w-5 h-5 text-brand-blue" />,
      tag: 'INTELLIGENCE',
      title: 'Applied AI & Telemetry',
      description: 'Real-time sensor intelligence, predictive analytics, and automated edge computing models.',
    },
    {
      icon: <Layers className="w-5 h-5 text-brand-blue" />,
      tag: 'VELOCITY',
      title: 'Turnkey Delivery',
      description: 'Rapid prototyping to field-tested production deployment with complete documentation and support.',
    },
  ];

  return (
    <section id="why-us" className="section-shell scroll-mt-24 bg-brand-crimson text-white">
      <div className="section-container">
        
        {/* Title and subtitle */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-eyebrow font-mono text-white">
            WHY STARVONIQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-brand-navy leading-tight">
            We Don&apos;t Just Build. <span className="text-brand-gold">We Engineer.</span>
          </h2>
          <p className="text-sm sm:text-base mt-4 font-normal">
            Bridging hardware, cloud intelligence, and high-performance software into reliable production systems.
          </p>
        </div>

        {/* 4 Feature Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item) => (
            <div
              key={item.title}
              className="surface-card group flex flex-col text-left p-7 transition-colors bg-brand-gold hover:border-brand-blue"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 transition-colors group-hover:border-brand-blue group-hover:bg-brand-blue group-hover:text-white">
                  <span className="group-hover:brightness-200 transition-all">
                    {item.icon}
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold tracking-wider text-white group-hover:text-brand-blue transition-colors">
                  {item.tag}
                </span>
              </div>

              <h3 className="text-base font-bold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};


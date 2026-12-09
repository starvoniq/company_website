import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Cpu, Layers, Wifi } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService?: (serviceId: string) => void;
}

const capabilityGroups = [
  {
    number: '01',
    title: 'Digital products',
    summary: 'Web experiences and custom software that make essential work simpler.',
    includes: ['Web development', 'Custom software'],
    serviceId: 'web-dev',
    Icon: Code2,
  },
  {
    number: '02',
    title: 'Connected systems',
    summary: 'Devices, sensors, and secure infrastructure designed to work together.',
    includes: ['IoT & embedded systems', 'Security & systems'],
    serviceId: 'iot-solutions',
    Icon: Wifi,
  },
  {
    number: '03',
    title: 'Applied intelligence',
    summary: 'AI and data systems that turn information into useful action.',
    includes: ['Artificial intelligence & data'],
    serviceId: 'ai-ml',
    Icon: Cpu,
  },
  {
    number: '04',
    title: 'Creative studio',
    summary: 'Digital experiences, visual content, and branded assets made to connect.',
    includes: ['Creative technology', 'Video & creative', 'Merchandise & branding'],
    serviceId: 'design-3d',
    Icon: Layers,
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => (
  <section id="services" className="section-shell scroll-mt-24 border-t-0 bg-brand-navy text-white">
    <div className="section-container">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-28 lg:col-span-4">
          <span className="section-eyebrow font-mono text-golden-yellow">
            CAPABILITIES
          </span>
          <h2 className="section-heading mb-5 text-white">
            Technology, without the noise.
          </h2>
          <p className="mb-7 max-w-sm text-sm leading-relaxed text-dark-panel-text/75 sm:text-base">
            Start with the challenge. Bring in only the capabilities needed to solve it.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-golden-yellow transition-colors hover:text-white"
          >
            View all services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:col-span-8">
          {capabilityGroups.map(({ Icon, ...group }) => (
            <article key={group.number} className="service-card group bg-brand-navy">
              <div className="mb-8 flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-dark-panel-text/60">
                  {group.number} / 04
                </span>
                <Icon aria-hidden="true" className="h-5 w-5 text-accent" />
              </div>
              <h3 className="mb-3 font-heading text-2xl font-bold text-white">
                {group.title}
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-slate-300">
                {group.summary}
              </p>
              <ul className="mb-8 space-y-2 border-t border-white/15 pt-4 text-xs font-medium text-slate-200">
                {group.includes.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onSelectService?.(group.serviceId)}
                aria-label={`Discuss ${group.title} with StarVoniq`}
                className="mt-auto inline-flex items-center gap-2 self-start text-xs font-bold uppercase tracking-wider text-golden-yellow transition-colors hover:text-white"
              >
                Discuss this capability
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonialsData } from '../data/siteData';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((current) => (current === 0 ? testimonialsData.length - 1 : current - 1));
  };

  const next = () => {
    setActiveIndex((current) => (current === testimonialsData.length - 1 ? 0 : current + 1));
  };

  return (
    <section id="testimonials" className="section-shell scroll-mt-24 bg-brand-obsidian">
      <div className="section-container">
        
        {/* Title row */}
        <div className="text-left mb-14">
          <span className="section-eyebrow font-mono text-brand-gold">
            CLIENT VALIDATION
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            Trusted By Engineering & <span className="text-white">Product Leaders.</span>
          </h2>
        </div>

        {/* Carousel Wrapper */}
        <div className="relative">
          {/* Previous Arrow Button */}
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="absolute -left-5 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-300 bg-white text-brand-navy transition-colors hover:border-brand-blue hover:text-brand-blue md:flex"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Next Arrow Button */}
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="absolute -right-5 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-300 bg-white text-brand-navy transition-colors hover:border-brand-blue hover:text-brand-blue md:flex"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* 3 Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonialsData.map((item, idx) => (
              <div
                key={item.id}
                className={`relative flex flex-col justify-between rounded-2xl border bg-brand-gold p-7 text-left transition-colors ${
                  idx === activeIndex
                    ? 'border-brand-white/20 bg-brand-gold/90'
                    : 'border-slate-200 hover:border-brand-blue'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Quote className="w-6 h-6 text-white fill-brand-blue/10 rotate-180" />
                    <span className="text-[10px] font-mono text-slate-400 font-semibold">VERIFIED CLIENT</span>
                  </div>

                  {/* Quote Body */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                    "{item.quote}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-xs font-bold text-white">
                    {item.author
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>

                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-brand-navy leading-tight">
                      {item.author}
                    </span>
                    <span className="text-[11px] text-slate-500 leading-tight">
                      {item.title}, {item.company}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonialsData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex ? 'w-6 bg-brand-blue' : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};


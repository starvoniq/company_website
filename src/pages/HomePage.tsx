import React, { useState } from 'react';
import { Hero } from '../components/Hero';
import { ServicesSection } from '../components/ServicesSection';
import { WorkSection } from '../components/WorkSection';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { ProcessSection } from '../components/ProcessSection';
import { TeamSection } from '../components/TeamSection';
// import { TestimonialsSection } from '../components/TestimonialsSection';
import { CtaBanner } from '../components/CtaBanner';
import { ContactModal } from '../components/ContactModal';

export const HomePage: React.FC = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('web-dev');

  const handleStartProject = (serviceId = 'web-dev') => {
    setSelectedService(serviceId);
    setIsContactOpen(true);
  };

  const handleViewWork = () => {
    const el = document.getElementById('portfolio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="w-full overflow-hidden">
      {/* 1. Hero Section */}
      <Hero
        onStartProject={() => handleStartProject('web-dev')}
        onViewWork={handleViewWork}
      />

      {/* 3. Services Section (connected technology capabilities) */}
      <ServicesSection
        onSelectService={(serviceId) => handleStartProject(serviceId)}
      />

      {/* 4. Portfolio Section ("Selected Work") */}
      <WorkSection />

      {/* 5. Value Proposition ("We Don't Just Build. We Solve.") */}
      <WhyChooseUs />

      {/* 6. Development Lifecycle (from idea to deployment) */}
      <ProcessSection />

      {/* 7. Team Showcase (StarVoniq's engineering team) */}
      <TeamSection />

      {/* 8. Client Testimonials ("What Our Clients Say") */}
      {/* <TestimonialsSection /> */}

      {/* 9. Full-width Call to Action ("Let's Build The Future Together.") */}
      <CtaBanner
        onStartProject={() => handleStartProject('software-dev')}
        onExploreWork={handleViewWork}
      />

      {/* Interactive Modals */}
      {isContactOpen && (
        <ContactModal
          isOpen
          onClose={() => setIsContactOpen(false)}
          defaultService={selectedService}
        />
      )}
    </main>
  );
};

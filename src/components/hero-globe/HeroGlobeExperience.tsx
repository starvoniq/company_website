import React, { useEffect, useRef, useState } from 'react';
import { projectsData } from '../../data/siteData';
import { getProjectsForDomain, technologyDomains } from '../../data/globeDomains';
import type { ProjectItem, TechnologyDomainId } from '../../types';
import { ProjectModal } from '../ProjectModal';
import { GlobeCanvas } from './GlobeCanvas';

interface HeroGlobeExperienceProps {
  onStartProject?: () => void;
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export const HeroGlobeExperience: React.FC<HeroGlobeExperienceProps> = ({
  onStartProject,
}) => {
  const [selectedDomainId, setSelectedDomainId] =
    useState<TechnologyDomainId | null>(null);
  const [highlightedDomainId, setHighlightedDomainId] =
    useState<TechnologyDomainId | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [status, setStatus] = useState(
    'Interactive Earth. Five technology domains are available. Focus the globe and use the arrow keys to explore.',
  );
  const reducedMotion = usePrefersReducedMotion();
  const lastInteractionAt = useRef(Date.now());
  const selectedDomain =
    technologyDomains.find((domain) => domain.id === selectedDomainId) ?? null;

  const handleInteraction = () => {
    lastInteractionAt.current = Date.now();
    setHighlightedDomainId(null);
  };

  const handleSelectDomain = (domainId: TechnologyDomainId | null) => {
    handleInteraction();
    setSelectedDomainId(domainId);
    if (!domainId) {
      setStatus('Globe view. Five technology domains are available.');
      return;
    }

    const domain = technologyDomains.find((item) => item.id === domainId);
    if (!domain) return;
    const count = getProjectsForDomain(domainId, projectsData).length;
    setStatus(
      `${domain.label} selected. ${
        count > 0
          ? `${count} associated ${count === 1 ? 'project' : 'projects'} revealed.`
          : 'No projects are assigned to this domain yet.'
      } Use the arrow keys to explore the scene, Enter to open a project, or Escape to clear selection.`,
    );
  };

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      if (
        selectedDomainId ||
        activeProject ||
        reducedMotion ||
        Date.now() - lastInteractionAt.current < 2000
      ) {
        return;
      }

      setHighlightedDomainId((current) => {
        const currentIndex = technologyDomains.findIndex(
          (domain) => domain.id === current,
        );
        return technologyDomains[(currentIndex + 1) % technologyDomains.length].id;
      });
    }, 2000);

    return () => window.clearInterval(intervalId);
  }, [activeProject, reducedMotion, selectedDomainId]);

  useEffect(() => {
    if (!selectedDomainId || activeProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleSelectDomain(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedDomainId, activeProject]);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px] select-none">
      <GlobeCanvas
        domains={technologyDomains}
        projects={projectsData}
        selectedDomainId={selectedDomainId}
        highlightedDomainId={highlightedDomainId}
        reducedMotion={reducedMotion}
        onSelectDomain={handleSelectDomain}
        onSelectProject={setActiveProject}
        onStatusChange={setStatus}
        onInteraction={handleInteraction}
      />
      {selectedDomain && getProjectsForDomain(selectedDomainId, projectsData).length === 0 && (
        <p className="sr-only">
          {selectedDomain.label} is selected. No projects are assigned to this domain yet.
        </p>
      )}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {status}
      </p>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onStartSimilar={onStartProject}
      />
    </div>
  );
};

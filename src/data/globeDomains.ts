import type { ProjectItem, TechnologyDomain, TechnologyDomainId } from '../types';

export const technologyDomains: TechnologyDomain[] = [
  {
    id: 'software-engineering',
    label: 'Software Engineering',
    shortLabel: 'Software Eng',
    description: 'Scalable web, mobile, and cloud platforms.',
    angleDeg: -90,
    latLon: [12, -74],
  },
  {
    id: 'artificial-intelligence',
    label: 'AI',
    shortLabel: 'AI & ML',
    description: 'Applied models, vision, and intelligent automation.',
    angleDeg: -18,
    latLon: [22, 18],
  },
  {
    id: 'iot-connected-systems',
    label: 'IoT and Connected Systems',
    shortLabel: 'IoT Systems',
    description: 'Sensors, telemetry, and edge-to-cloud hardware.',
    angleDeg: 54,
    latLon: [-1, 36],
  },
  {
    id: 'cybersecurity',
    label: 'Cybersecurity',
    shortLabel: 'Cybersecurity',
    description: 'Zero-trust architecture, hardening, and resilience.',
    angleDeg: 126,
    latLon: [36, -10],
  },
  {
    id: 'data-engineering-analytics',
    label: 'Data Engineering and Analytics',
    shortLabel: 'Data & Analytics',
    description: 'Real-time pipelines, warehousing, and decision intelligence.',
    angleDeg: 198,
    latLon: [-22, 24],
  },
];

export function getProjectsForDomain(
  domainId: TechnologyDomainId | null,
  projects: ProjectItem[],
): ProjectItem[] {
  if (!domainId) return [];
  return projects.filter((project) => project.domainId === domainId);
}

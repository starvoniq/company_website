import React, { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { StarVoniqLogo } from './StarVoniqLogo';

interface NavbarProps {
  onOpenContactModal?: () => void;
}

const navLinks = [
  { name: 'Home', href: '/', sectionId: 'hero' },
  { name: 'Services', href: '/services', sectionId: 'services' },
  { name: 'Work', href: '/portfolio', sectionId: 'portfolio' },
  { name: 'About', href: '/about', sectionId: 'team' },
];

const sectionNavPaths: Record<string, string> = {
  hero: '/',
  services: '/services',
  portfolio: '/portfolio',
  'why-us': '/about',
  process: '/about',
  team: '/about',
  testimonials: '/about',
};

const trackedSectionIds = Object.keys(sectionNavPaths);

export const Navbar: React.FC<NavbarProps> = ({ onOpenContactModal }) => {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname !== '/') {
      return;
    }

    const sections = trackedSectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) {
          setActiveSection(visibleSection.target.id);
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: [0, 0.25, 0.5, 0.75],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const closeMenu = () => setMobileMenuOpen(false);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    window.addEventListener('keydown', closeOnEscape);
    window.addEventListener('popstate', closeMenu);
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('popstate', closeMenu);
    };
  }, [mobileMenuOpen]);

  const activePath =
    location.pathname === '/'
      ? sectionNavPaths[activeSection] ?? '/'
      : location.pathname;

  const handleNavClick = (
    link: (typeof navLinks)[number],
    event: React.MouseEvent,
  ) => {
    setMobileMenuOpen(false);

    if (location.pathname !== '/') return;

    const section = document.getElementById(link.sectionId);
    if (!section) return;

    event.preventDefault();
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(link.sectionId);
  };

  const openContact = () => {
    setMobileMenuOpen(false);
    if (onOpenContactModal) {
      onOpenContactModal();
    } else {
      navigate('/contact');
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50  bg-brand-gold/90 backdrop-blur-sm">
      <div className="page-container flex min-h-16 items-center justify-between gap-6 py-2">
        <StarVoniqLogo size="sm" />

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.href}
              onClick={(event) => handleNavClick(link, event)}
              aria-current={activePath === link.href ? 'page' : undefined}
              className={`border-b-2 px-3 py-2 text-sm font-semibold transition-colors ${
                activePath === link.href
                  ? 'border-brand-blue text-brand-blue'
                  : 'border-transparent text-slate-600 hover:text-brand-navy'
              }`}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <button type="button" onClick={openContact} className="brand-button hidden px-4 py-2.5 lg:inline-flex">
          <span>Let&apos;s Talk</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="rounded-lg p-2 text-brand-navy transition-colors hover:bg-slate-100 lg:hidden"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                onClick={(event) => handleNavClick(link, event)}
                aria-current={activePath === link.href ? 'page' : undefined}
                className={`rounded-lg px-3 py-3 text-sm font-semibold transition-colors ${
                  activePath === link.href
                    ? 'bg-blue-50 text-brand-blue'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-brand-navy'
                }`}
              >
                {link.name}
              </NavLink>
            ))}
            <button type="button" onClick={openContact} className="brand-button mt-3 w-full">
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};

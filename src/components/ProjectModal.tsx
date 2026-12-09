import React, { useEffect, useRef } from 'react';
import { X, Calendar, User, Tag, CheckCircle2 } from 'lucide-react';
import type { ProjectItem } from '../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStartSimilar?: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onStartSimilar,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  onCloseRef.current = onClose;

  useEffect(() => {
    if (!project) return;

    triggerRef.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute('hidden'));

      if (focusable.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (document.activeElement === dialogRef.current) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [project]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/70 backdrop-blur-sm animate-in fade-in duration-200"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCloseRef.current();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-heading"
        tabIndex={-1}
        className="relative w-full max-w-3xl bg-white border border-brand-border rounded-xl overflow-hidden text-left max-h-[90vh] flex flex-col"
      >
        
        {/* Header bar */}
        <div className="flex items-center justify-between p-6 border-b border-brand-border shrink-0 bg-brand-canvas">
          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-brand-blue ">
              {project.tag}
            </span>
            <span className="text-xs text-muted font-medium">
              {project.category}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project dialog"
            className="p-2 rounded-full bg-section-alt hover:bg-divider text-body hover:text-heading transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Main Screenshot */}
          <div className="relative aspect-21/10 w-full rounded-2xl overflow-hidden border border-brand-border bg-slate-950">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-contain object-center"
            />
          </div>

          {/* Title & Metadata */}
          <div>
            <h2 id="project-modal-heading" className="text-2xl sm:text-3xl font-extrabold text-brand-navy mb-3">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-body leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Quick Meta */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-brand-canvas border border-brand-border">
            {project.client && (
              <div className="flex items-center gap-2 text-xs">
                <User className="w-4 h-4 text-brand-blue shrink-0" />
                <div>
                  <span className="text-muted block">Client</span>
                  <span className="text-brand-navy font-semibold">{project.client}</span>
                </div>
              </div>
            )}
            {project.year && (
              <div className="flex items-center gap-2 text-xs">
                <Calendar className="w-4 h-4 text-brand-blue shrink-0" />
                <div>
                  <span className="text-muted block">Delivered</span>
                  <span className="text-brand-navy font-semibold">{project.year}</span>
                </div>
              </div>
            )}
            <div className="flex items-center gap-2 text-xs">
              <Tag className="w-4 h-4 text-brand-blue shrink-0" />
              <div>
                <span className="text-muted block">Category</span>
                <span className="text-brand-navy font-semibold">{project.category}</span>
              </div>
            </div>
          </div>

          {/* Key Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-3">
                Key Deliverables & Results
              </h4>
              <ul className="space-y-2">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-body">
                    <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="p-6 border-t border-brand-border shrink-0 flex items-center justify-between bg-brand-canvas">
          <button
            onClick={() => {
              onClose();
              if (onStartSimilar) onStartSimilar();
            }}
            className="px-6 py-2.5 rounded-full bg-cta hover:bg-cta-hover text-cta-text font-bold text-xs uppercase tracking-wider cursor-pointer transition-all"
          >
            Build A Similar Project
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-brand-navy transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

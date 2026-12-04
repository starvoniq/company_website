import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight, Loader2, AlertCircle } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  defaultService = 'web-dev',
}) => {
  const [selectedService, setSelectedService] = useState(defaultService);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const services = [
    { id: 'web-dev', label: 'Web Development' },
    { id: 'software-dev', label: 'Software Development' },
    { id: 'iot-solutions', label: 'IoT & Embedded Systems' },
    { id: 'ai-ml', label: 'Artificial Intelligence & Data' },
    { id: 'security-systems', label: 'Security & Systems' },
    { id: 'design-3d', label: 'Creative Technology' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const serviceObj = services.find((s) => s.id === selectedService);
      const serviceName = serviceObj ? serviceObj.label : selectedService;

      const submission = new FormData();
      submission.append('access_key', '7d2c979e-d111-466a-808f-3d14fa182603');
      submission.append('from_name', 'StarVoniq Quick Contact Modal');
      submission.append('subject', `New Project Inquiry from ${formData.name} (${serviceName})`);
      submission.append('name', formData.name);
      submission.append('email', formData.email);
      submission.append('phone', formData.phone || 'N/A');
      submission.append('service', serviceName);
      submission.append('message', formData.message);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: submission,
      });

      const data = await response.json();
      if (data.success) {
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          message: '',
        });
        setTimeout(() => {
          setIsSubmitted(false);
          onClose();
        }, 3000);
      } else {
        setErrorMessage(data.message || 'Failed to submit inquiry. Please try again.');
      }
    } catch {
      setErrorMessage('Network error occurred. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white border border-brand-border rounded-3xl p-6 sm:p-8  overflow-hidden text-left">
        
        {/* Subtle glow corner */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-brand-navy transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-blue-50 text-brand-blue flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-brand-navy mb-2">Message Sent Successfully!</h3>
            <p className="text-slate-600 text-sm max-w-sm">
              Thank you for reaching out to StarVoniq. Our engineering and branding team will review your project and get back to you within 24 hours.
            </p>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-blue block mb-1">
                GET IN TOUCH
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
                Let's Build Something Great.
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Tell us about your project vision, timeline, and goals.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Service Selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Select Required Service
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {services.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedService(s.id)}
                      className={`text-xs py-2 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                        selectedService === s.id
                          ? 'bg-blue-50 border-brand-blue text-brand-blue font-bold'
                          : 'bg-brand-canvas border-brand-border text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Two Column Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Alex Kimani"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-brand-canvas border border-brand-border text-brand-ink placeholder-slate-400 text-xs focus:outline-none focus:border-brand-blue focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Work Email *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-brand-canvas border border-brand-border text-brand-ink placeholder-slate-400 text-xs focus:outline-none focus:border-brand-blue focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  placeholder="+254 700 000 000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-canvas border border-brand-border text-brand-ink placeholder-slate-400 text-xs focus:outline-none focus:border-brand-blue focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Project Details *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe your project, objectives, technical requirements, or timeline..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-canvas border border-brand-border text-brand-ink placeholder-slate-400 text-xs focus:outline-none focus:border-brand-blue focus:bg-white transition-colors resize-none"
                />
              </div>

              {errorMessage && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-full bg-brand-gold hover:bg-brand-gold-hover disabled:opacity-60 text-brand-navy font-bold text-xs uppercase tracking-wider   flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed transition-all"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-brand-navy" />
                      <span>Submitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Project Inquiry</span>
                      <ArrowRight className="w-4 h-4 text-brand-navy" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};

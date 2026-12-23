import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { StarCursorTrail } from './components/StarCursorTrail';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { SeasonalEffects } from './components/SeasonalEffects';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [pathname, hash]);

  return null;
}

export function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [contactService, setContactService] = useState('web-dev');

  const openContactModal = (service = 'web-dev') => {
    setContactService(service);
    setIsContactModalOpen(true);
  };

  const closeContactModal = () => {
    setIsContactModalOpen(false);
  };

  return (
    <BrowserRouter>
      <div className="relative flex min-h-screen flex-col bg-page font-sans text-body selection:bg-accent/20 selection:text-heading">
      <SeasonalEffects />
        <StarCursorTrail />
        <ScrollToTop />
        <Navbar onOpenContactModal={() => openContactModal('web-dev')} />
        
        <div className="grow">
          <Routes>
            <Route path="/" element={<HomePage onOpenContactModal={openContactModal} />} />
            <Route path="/services" element={<ServicesPage onOpenContactModal={openContactModal} />} />
            <Route path="/portfolio" element={<PortfolioPage onOpenContactModal={openContactModal} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="*" element={<HomePage onOpenContactModal={openContactModal} />} />
          </Routes>
        </div>

        <Footer />

        <ContactModal
          isOpen={isContactModalOpen}
          onClose={closeContactModal}
          defaultService={contactService}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;


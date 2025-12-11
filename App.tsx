import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Snowfall from './components/Snowfall';
import PromptGenerator from './components/PromptGenerator';
import LegalModal from './components/LegalModal';
import FAQ from './components/FAQ';
import AccessScreen from './components/AccessScreen';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [legalModalOpen, setLegalModalOpen] = useState<'privacy' | 'terms' | 'disclaimer' | null>(null);

  useEffect(() => {
    // Check session storage for existing session
    const storedAuth = sessionStorage.getItem('sncs_auth');
    if (storedAuth === 'true') {
        setIsAuthenticated(true);
    }
  }, []);

  const handleAccess = () => {
    setIsAuthenticated(true);
    sessionStorage.setItem('sncs_auth', 'true');
  };

  return (
    <div className="min-h-screen bg-green-950 text-green-50 selection:bg-[#008000] selection:text-white relative">
      <Snowfall />
      
      {!isAuthenticated ? (
        <AccessScreen onAccess={handleAccess} />
      ) : (
        <>
          <Navbar />
          <Hero />
          <Services />
          <PromptGenerator />
          <About />
          <Testimonials />
          <FAQ />
          <Contact />
          <Footer onOpenLegal={setLegalModalOpen} />
          <Chatbot />
          <LegalModal type={legalModalOpen} onClose={() => setLegalModalOpen(null)} />
        </>
      )}
    </div>
  );
};

export default App;
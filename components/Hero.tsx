import React from 'react';
import { Star, Gift } from 'lucide-react';

const Hero: React.FC = () => {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      
      // Determine actual DOM element ID (map tools-* to tools)
      const isToolsLink = targetId.startsWith('tools-');
      const sectionId = isToolsLink ? 'tools' : targetId;
      const element = document.getElementById(sectionId);

      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        
        // Update URL
        // For tools, we use location.hash to trigger PromptGenerator's internal listener
        // For others, we use pushState to update URL without browser jump behavior
        if (isToolsLink) {
           window.location.hash = href;
        } else {
           window.history.pushState(null, '', href);
        }
      }
    }
  };

  return (
    <div id="home" className="relative bg-green-950 overflow-hidden min-h-screen flex items-center justify-center pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1512389142860-9c449e58a543?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80"
          alt="Festive Office"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-green-950 via-green-950/80 to-transparent"></div>
        
        {/* Floating Credit Card Effect (CSS Pattern) */}
        <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M4 4h52v32H4z' fill='none' stroke='%23ffffff' stroke-width='2'/%3E%3Cpath d='M4 14h52' stroke='%23ffffff' stroke-width='2'/%3E%3C/svg%3E")`,
            backgroundSize: '120px 120px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center space-x-2 bg-[#FFD700]/10 border border-[#FFD700]/50 rounded-full px-4 py-1 mb-8 animate-pulse">
          <Star className="w-4 h-4 text-[#FFD700]" fill="currentColor" />
          <span className="text-[#FFD700] text-sm font-medium">Holiday Special: Free Consultation Ends Dec 31st</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-lg">
          Sleep in <span className="text-[#FFD700] italic font-serif">Financial</span> Peace
        </h1>
        
        <p className="mt-4 text-xl md:text-2xl text-green-100 max-w-3xl mx-auto font-light leading-relaxed">
          Don't let bad credit steal your holiday joy. At Silent Night Credit Solutions, we deck the halls with approvals and clear away the debt.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#tools-audit" 
            onClick={(e) => handleSmoothScroll(e, '#tools-audit')}
            className="px-8 py-4 bg-[#008000] hover:bg-[#006400] text-white border-2 border-transparent hover:border-[#FFD700] rounded-lg font-bold text-lg shadow-[0_0_20px_rgba(0,128,0,0.5)] transition-all flex items-center justify-center gap-2 group"
          >
            <Gift className="w-5 h-5 group-hover:rotate-12 transition-transform text-[#FFD700]" />
            Get Your Free Audit
          </a>
          <a 
            href="#services" 
            onClick={(e) => handleSmoothScroll(e, '#services')}
            className="px-8 py-4 bg-transparent border-2 border-[#FFD700]/50 hover:border-[#FFD700] text-[#FFD700] hover:bg-[#FFD700]/10 rounded-lg font-medium text-lg transition-all"
          >
            Explore Services
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
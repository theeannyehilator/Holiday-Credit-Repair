import React, { useState } from 'react';
import { Menu, X, CreditCard } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (href.startsWith('#')) {
      const targetId = href.substring(1);
      
      const isToolsLink = targetId.startsWith('tools-');
      const sectionId = isToolsLink ? 'tools' : targetId;
      const element = document.getElementById(sectionId);

      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        
        if (isToolsLink) {
           window.location.hash = href;
        } else {
           window.history.pushState(null, '', href);
        }
      }
    } else {
      // External links
      window.location.href = href;
    }
  };

  return (
    <nav className="fixed w-full z-50 bg-green-950/90 backdrop-blur-md border-b border-[#FFD700]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 text-[#FFD700] font-bold text-xl flex items-center gap-2">
              <CreditCard className="w-6 h-6" />
              <span className="font-serif tracking-wider">Silent Night</span>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className="text-green-100 hover:text-[#FFD700] px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="https://calendly.com/createwealthwithnye/30" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#008000] hover:bg-[#006400] text-white border border-[#FFD700]/50 px-4 py-2 rounded-full text-sm font-bold transition-all shadow-[0_0_15px_rgba(0,128,0,0.4)] hover:shadow-[0_0_20px_rgba(255,215,0,0.4)]"
              >
                Book Now
              </a>
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="bg-green-900 inline-flex items-center justify-center p-2 rounded-md text-green-100 hover:text-white hover:bg-green-800 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-green-950 border-b border-[#FFD700]/20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="text-green-100 hover:text-[#FFD700] block px-3 py-2 rounded-md text-base font-medium"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://calendly.com/createwealthwithnye/30"
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#FFD700] block px-3 py-2 rounded-md text-base font-bold bg-[#008000]/20 border border-[#FFD700]/30 mt-4 text-center"
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
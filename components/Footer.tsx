import React from 'react';
import { CreditCard } from 'lucide-react';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'terms' | 'disclaimer') => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  
  const serviceLinks = [
    { name: 'Credit Repair', href: '#tools-audit' },
    { name: 'Debt Management', href: '#tools-budget' },
    { name: 'Identity Theft Protection', href: 'https://nayanaclark.legalshieldassociate.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAQ0xDSwOm2XZleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAaceYyVD5RFUUPVrK8weQs0II46sEULdHVJP_lxkcJnIV9A5sjAeKF3S6etGgg_aem_m1Lnqe-CPEtkyds0po4HkA', isExternal: true },
  ];

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string, isExternal?: boolean) => {
    if (isExternal) return;

    if (href.startsWith('#')) {
      e.preventDefault();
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
    }
  };

  return (
    <footer className="bg-green-950 pt-16 pb-8 border-t border-[#FFD700]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4 text-[#FFD700]">
              <CreditCard className="w-6 h-6" />
              <span className="font-serif text-xl font-bold tracking-wider">Silent Night</span>
            </div>
            <p className="text-green-200/70 text-sm leading-relaxed max-w-sm">
              Helping families restore their financial reputation with integrity, speed, and holiday cheer. Sleep in peace knowing your credit is in expert hands.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Services</h4>
            <ul className="space-y-2 text-sm text-green-200/70">
              {serviceLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    target={link.isExternal ? "_blank" : undefined}
                    rel={link.isExternal ? "noopener noreferrer" : undefined}
                    onClick={(e) => handleSmoothScroll(e, link.href, link.isExternal)}
                    className="hover:text-[#FFD700] transition-colors cursor-pointer"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Legal</h4>
            <ul className="space-y-2 text-sm text-green-200/70">
              <li>
                <button onClick={() => onOpenLegal('privacy')} className="hover:text-[#FFD700] transition-colors text-left">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('terms')} className="hover:text-[#FFD700] transition-colors text-left">
                  Terms of Service
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegal('disclaimer')} className="hover:text-[#FFD700] transition-colors text-left">
                  Disclaimer
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-green-900 pt-8 flex justify-center md:justify-start">
          <p className="text-green-300/50 text-xs text-center md:text-left">
            © {new Date().getFullYear()} Silent Night Credit Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
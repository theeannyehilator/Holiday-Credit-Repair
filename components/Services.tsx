import React from 'react';
import { ShieldCheck, BarChart3, FileSearch, Sparkles, ExternalLink } from 'lucide-react';

const services = [
  {
    title: "Credit Repair Restoration",
    description: "We challenge inaccuracies with the bureaus so you can start the new year with a clean slate.",
    icon: ShieldCheck,
    href: "#tools-audit",
    isExternal: false
  },
  {
    title: "Budgeting & Pay It Down Quick",
    description: "Expert strategies to master your cash flow, create a zero-based budget, and accelerate your debt payoff plan.",
    icon: BarChart3,
    href: "#tools-budget",
    isExternal: false
  },
  {
    title: "Legal Shield & ID Protection",
    description: "Get comprehensive Legal Services & 24/7 Identity Monitoring. Click here to sign up for protection.",
    icon: FileSearch,
    href: "https://nayanaclark.legalshieldassociate.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAQ0xDSwOm2XZleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAaceYyVD5RFUUPVrK8weQs0II46sEULdHVJP_lxkcJnIV9A5sjAeKF3S6etGgg_aem_m1Lnqe-CPEtkyds0po4HkA",
    isExternal: true
  }
];

const Services: React.FC = () => {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string, isExternal: boolean) => {
    if (isExternal) return; // Allow default behavior for external links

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
    <section id="services" className="py-20 bg-green-900 relative scroll-mt-20">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Gifts to You</h2>
          <p className="text-green-200 max-w-2xl mx-auto">
            Comprehensive credit solutions designed to unwrap your financial potential this holiday season.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <a 
              key={index} 
              href={service.href}
              target={service.isExternal ? "_blank" : undefined}
              rel={service.isExternal ? "noopener noreferrer" : undefined}
              onClick={(e) => handleSmoothScroll(e, service.href, service.isExternal)}
              className="bg-green-950 border border-green-800 p-8 rounded-xl hover:border-[#FFD700]/50 hover:shadow-[0_0_20px_rgba(255,215,0,0.1)] transition-all group block h-full relative overflow-hidden cursor-pointer"
            >
              {service.isExternal && (
                <div className="absolute top-4 right-4 opacity-50 group-hover:opacity-100 transition-opacity">
                    <ExternalLink className="w-4 h-4 text-[#FFD700]" />
                </div>
              )}
              <div className="w-14 h-14 bg-green-900 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#FFD700]/20 transition-colors">
                <service.icon className="w-7 h-7 text-[#FFD700]" />
              </div>
              <h3 className="text-xl font-bold text-green-50 mb-3 flex items-center gap-2">
                {service.title}
              </h3>
              <p className="text-green-200/80 leading-relaxed">
                {service.description}
              </p>
              {service.isExternal && (
                <p className="mt-4 text-[#FFD700] text-sm font-bold flex items-center gap-1">
                  Sign Up Now <ExternalLink className="w-3 h-3" />
                </p>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
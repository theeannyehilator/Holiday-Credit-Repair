import React from 'react';
import { CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-green-950 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* New Hero Image Section - Founder Standing */}
        <div className="relative mb-20 group">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#FFD700] via-[#008000] to-[#FFD700] rounded-2xl opacity-30 blur-lg group-hover:opacity-50 transition-opacity duration-1000"></div>
          <div className="relative h-[500px] md:h-[800px] w-full rounded-2xl overflow-hidden border border-[#FFD700]/30 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1573164574572-cb89e39749b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80" 
              alt="Nye Thee Annyehilator Clark - Founder" 
              className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-green-950 via-transparent to-transparent opacity-90"></div>
            <div className="absolute bottom-8 left-8 right-8 text-center md:text-left">
              <p className="text-[#FFD700] font-serif text-xl italic mb-2">Dedicated to your freedom</p>
              <h3 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">Standing Tall For Your Financial Future</h3>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Image Side */}
          <div className="lg:w-1/2 relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#FFD700] to-[#008000] rounded-2xl opacity-20 blur-lg"></div>
            <img 
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1073&q=80" 
              alt="Happy homeowners standing in front of their new home with keys" 
              className="relative rounded-2xl shadow-2xl border border-[#FFD700]/30 w-full object-cover h-[500px]"
            />
            <div className="absolute -bottom-6 -right-6 bg-green-900 p-6 rounded-xl border border-[#FFD700]/30 shadow-xl">
              <p className="text-4xl font-bold text-[#FFD700]">17+</p>
              <p className="text-sm text-green-200">Years Banking Exp.</p>
            </div>
          </div>

          {/* Text Side */}
          <div className="lg:w-1/2">
            <h2 className="text-[#FFD700] font-bold tracking-widest uppercase text-sm mb-2">About The Founder</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Restoring Hope & Breaking Chains</h3>
            
            <p className="text-green-200 mb-6 leading-relaxed">
              Founded by <strong className="text-white">Nye "Thee Annyehilator" Clark</strong>, Silent Night Credit Solutions represents a fierce commitment to financial justice. A paralegal since 2011 with over 17 years of banking experience, Nye brings legal precision to the fight for your financial freedom, having secured over <strong className="text-[#FFD700]">$600k in settlements</strong> for clients in personal injury and lawsuits.
            </p>
            <p className="text-green-200 mb-8 leading-relaxed">
              We are dedicated to educating and freeing the formerly incarcerated. In the spirit of true restoration, <strong className="text-[#FFD700]">50% of all proceeds</strong> go to <span className="font-semibold text-white">JABS Place</span>, a 501c3 non-profit organization that provides education and resources to help the formerly incarcerated community thrive.
            </p>

            <div className="space-y-4">
              {['Paralegal Since 2011', '17 Years Banking Experience', 'Over $600k in Client Settlements'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#008000]" />
                  <span className="text-green-100">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
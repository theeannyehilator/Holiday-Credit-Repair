import React, { useState } from 'react';
import { Mail, Phone, MapPin, Calendar, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    service: 'General Question',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = `New Website Inquiry: ${formData.service} - ${formData.firstName} ${formData.lastName}`;
    const body = `Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Service Interest: ${formData.service}

Message:
${formData.message}`;

    // Open default email client
    window.location.href = `mailto:info@creditcredit.credit?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="py-20 bg-green-950 relative overflow-hidden scroll-mt-20">
      {/* Decorative Red Ribbon Effect */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-red-600 transform rotate-45 translate-x-32 -translate-y-32 opacity-10"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#008000] transform rotate-45 -translate-x-32 translate-y-32 opacity-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">Start Your Journey to a Silent Night</h2>
            <p className="text-green-200 mb-8 text-lg">
              Ready to leave financial stress behind? Book a time directly on our calendar or send us a message below.
            </p>

            {/* Direct Booking Button */}
            <a 
              href="https://calendly.com/createwealthwithnye/30" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FFD700] hover:bg-amber-400 text-green-950 px-8 py-4 rounded-lg font-bold text-lg mb-12 shadow-[0_0_20px_rgba(255,215,0,0.3)] transition-all transform hover:-translate-y-1"
            >
              <Calendar className="w-5 h-5" />
              Schedule Consultation
            </a>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-900 rounded-lg text-[#FFD700] border border-[#FFD700]/20">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Call Us</h4>
                  <p className="text-green-300">702.512.9033</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-900 rounded-lg text-[#FFD700] border border-[#FFD700]/20">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Email Us</h4>
                  <p className="text-green-300">info@creditcredit.credit</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-900 rounded-lg text-[#FFD700] border border-[#FFD700]/20">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Visit Us</h4>
                  <p className="text-green-300">
                    123 Candy Cane Lane, North Pole, AK 99705 <span className="text-[#FFD700] italic text-sm">(Not really, but imagine the commute!)</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-green-900 p-8 rounded-2xl border border-[#FFD700]/30 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#FFD700]" />
              Send a Message
            </h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-green-200 mb-2">First Name</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full bg-green-950 border border-green-800 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-[#FFD700] focus:border-transparent outline-none transition-all" 
                    placeholder="John"
                    required 
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-green-200 mb-2">Last Name</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full bg-green-950 border border-green-800 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-[#FFD700] focus:border-transparent outline-none transition-all" 
                    placeholder="Doe"
                    required 
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-green-200 mb-2">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-green-950 border border-green-800 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-[#FFD700] focus:border-transparent outline-none transition-all" 
                  placeholder="john@example.com"
                  required 
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-green-200 mb-2">Interested Service</label>
                <select 
                  id="service" 
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full bg-green-950 border border-green-800 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-[#FFD700] focus:border-transparent outline-none transition-all"
                >
                  <option>General Question</option>
                  <option>Credit Repair</option>
                  <option>Debt Management</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-green-200 mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={4} 
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-green-950 border border-green-800 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-[#FFD700] focus:border-transparent outline-none transition-all" 
                  placeholder="Tell us how we can help..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="w-full bg-[#008000] hover:bg-[#006400] text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-[#008000]/50 transition-all flex items-center justify-center gap-2 border border-[#FFD700]/30">
                <Send className="w-5 h-5" />
                Send Message (Opens Email)
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
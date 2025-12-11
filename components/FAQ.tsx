import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Does this work? Can I buy a home using this process?",
      answer: "Results may vary. Yes, you can buy a home using this process. While every credit profile is unique, our strategies are designed to help you remove inaccuracies and improve your creditworthiness for major milestones like home ownership."
    },
    {
      question: "Are there refunds?",
      answer: "No. Because prompts, templates, and digital resources are given immediately upon purchase, strictly no refunds are issued."
    },
    {
      question: "Is this legal advice?",
      answer: "No. This content is for educational purposes only. We are not lawyers. If you require legal advice, please consult with a qualified attorney."
    },
    {
      question: "Who is this for?",
      answer: "This is for anyone looking to take control of their financial future, specifically those dealing with negative items on their credit report who want to learn how to dispute them effectively."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-green-900 border-t border-[#FFD700]/20 relative scroll-mt-20">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-10"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center p-3 bg-green-800 rounded-full mb-4 border border-[#FFD700]/30 shadow-[0_0_15px_rgba(255,215,0,0.2)]">
                <HelpCircle className="w-8 h-8 text-[#FFD700]" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-serif">Frequently Asked Questions</h2>
            <p className="text-green-200">Common questions from our community.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-green-950 rounded-xl border border-green-800 overflow-hidden hover:border-[#FFD700]/30 transition-colors">
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-green-900/50 transition-colors group"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-green-50 group-hover:text-[#FFD700] transition-colors">{faq.question}</span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-[#FFD700]" />
                ) : (
                  <Plus className="w-5 h-5 text-green-400 group-hover:text-[#FFD700]" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 pt-2 text-green-200/90 leading-relaxed border-t border-green-900/50 bg-green-900/20">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
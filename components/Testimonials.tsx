import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Carol B.",
    text: "I was denied a mortgage in November. By January, Silent Night had removed three major errors, and we closed on our dream home!",
    rating: 5,
  },
  {
    name: "Nicholas S.",
    text: "Truly a miracle worker. The team was patient, professional, and helped me understand exactly where my money was going.",
    rating: 5,
  },
  {
    name: "Mary C.",
    text: "The best gift I gave myself was hiring them. My score went up 80 points in just 45 days. Highly recommend!",
    rating: 5,
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-green-900 border-y border-green-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-white mb-12 font-serif">Stories of Holiday Cheer</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-green-950 p-8 rounded-lg border border-green-800 relative shadow-lg">
              <div className="absolute -top-4 left-8">
                <div className="flex gap-1 bg-green-900 px-3 py-1 rounded-full border border-[#FFD700]/30">
                  {[...Array(t.rating)].map((_, r) => (
                    <Star key={r} className="w-4 h-4 text-[#FFD700] fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-green-200 italic mb-6 pt-4">"{t.text}"</p>
              <p className="text-white font-bold text-right">- {t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
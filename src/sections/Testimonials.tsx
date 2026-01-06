'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Sunverge made switching to solar so easy. Our electricity bills dropped and the power never goes off. Installation was fast too!",
    author: "Aisha O.",
    location: "Abuja",
    initials: "AO"
  },
  {
    quote: "I run a small business and power was a nightmare. With Sunverge’s help, we’ve had stable power for months now. Totally worth it.",
    author: "Femi B.",
    location: "Lagos",
    initials: "FB"
  },
  {
    quote: "The team was professional and friendly. They answered all my questions and delivered exactly what I needed. Highly recommend!",
    author: "Ngozi E.",
    location: "Enugu",
    initials: "NE"
  }
];

const Testimonials = () => {
  return (
    <section className="bg-slate-50 py-24 px-6" id="testimonials">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-yellow-600 font-bold tracking-widest uppercase text-xs">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-4 mb-6 tracking-tight">
            Trusted by Homes & <span className="text-slate-400">Businesses.</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            We’ve helped families and entrepreneurs across Nigeria achieve energy independence. 
            Here is what they have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 relative group"
            >
              <div className="absolute top-8 right-8 text-yellow-100 group-hover:text-yellow-400 transition-colors duration-300">
                <Quote size={40} fill="currentColor" />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-slate-700 text-lg leading-relaxed mb-8 relative z-10">
                “{t.quote}”
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-600 text-sm border-2 border-white shadow-sm">
                  {t.initials}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 leading-none mb-1">
                    {t.author}
                  </h4>
                  <p className="text-sm text-slate-500 font-medium">
                    {t.location}, Nigeria
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

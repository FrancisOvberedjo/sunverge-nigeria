'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const AboutUs = () => {
  const highlights = [
    "Certified Technical Experts",
    "High-Efficiency Tier 1 Panels",
    "24/7 Monitoring & Support",
    "Tailored Energy Solutions"
  ];

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative bg-white py-24 px-6 overflow-hidden"
    >
      {/* Decorative Background Accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 -skew-x-12 translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Visual Side */}
        <div className="relative group order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative z-10 w-full h-[400px] md:h-[500px] rounded-[2.5rem] overflow-hidden shadow-2xl"
          >
            <Image
              src="/images/solar-installation.jpg"
              alt="Sunverge Solar Installation"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
          
          {/* Accent Box */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-yellow-400 rounded-3xl -z-10 hidden md:block" />
        </div>

        {/* Text Content Side */}
        <div className="order-1 lg:order-2">
          <span className="text-yellow-600 font-bold tracking-widest uppercase text-xs">
            Our Story
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-4 mb-6 leading-tight">
            Reliable Energy for the <br />
            <span className="text-slate-400">Nigerian Future.</span>
          </h2>
          
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            "We're on a mission to make solar energy simple, affordable, and accessible. 
            At <span className="text-slate-900 font-semibold">Sunverge Nigeria</span>, 
            we don't just install panels; we build energy independence for homes, 
            offices, and communities across the nation.
          </p>

          {/* Feature List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {highlights.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="text-yellow-500" size={20} />
                <span className="text-slate-700 font-medium">{item}</span>
              </div>
            ))}
          </div>

          <Link href="/about" className="inline-block">
            <button className="group flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200">
              Learn More About Us
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
     
      </div>
    </motion.section>
  );
};

export default AboutUs;
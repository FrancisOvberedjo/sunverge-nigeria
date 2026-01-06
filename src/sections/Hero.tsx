'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, Zap, ShieldCheck, Headphones } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full bg-white pt-20 overflow-hidden">
      {/* Subtle Background Pattern - Modern Touch */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} 
      />

      <div className="max-w-7xl mx-auto px-6 pt-12 pb-24 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Side: Content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 bg-yellow-50 border border-yellow-100 px-3 py-1 rounded-full text-yellow-700 text-xs font-bold uppercase tracking-wider mb-6">
            <Zap size={14} className="fill-yellow-500" />
            Nigeria's #1 Solar Provider
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
            Clean Energy <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500">
              For Every Home.
            </span>
          </h1>

          <p className="mt-8 text-lg text-slate-600 leading-relaxed max-w-xl">
            At <span className="font-bold text-slate-900">Sunverge</span>, we bridge the energy gap with high-efficiency solar systems designed for the Nigerian climate. Take control of your power today.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link
              href="/quote"
              className="group flex items-center justify-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all hover:shadow-xl active:scale-95"
            >
              Get a Free Quote
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-3 border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all active:scale-95"
            >
              <Phone size={18} />
              Call Us Now
            </Link>
          </div>

          {/* Social Proof Stats */}
          <div className="mt-12 pt-10 border-t border-slate-100 flex flex-wrap gap-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-50 rounded-lg text-green-600">
                <ShieldCheck size={24} />
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900">1,000+</p>
                <p className="text-sm text-slate-500">Installations</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                <Headphones size={24} />
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900">24/7</p>
                <p className="text-sm text-slate-500">Local Support</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Visuals */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
            <Image
              src="/images/solar-panels.jpg" 
              alt="Solar panels in Nigeria"
              fill
              className="object-cover"
              priority
            />
            {/* Gradient Overlay for the image itself */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
          </div>
          
          {/* Floating Badge */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-50 hidden md:block"
          >
            <p className="text-slate-500 text-sm font-medium">Monthly Savings</p>
            <p className="text-3xl font-black text-green-600">Up to 75%</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;


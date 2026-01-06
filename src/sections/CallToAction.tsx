'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';

const CallToAction = () => {
  return (
    <section className="bg-white py-24 px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto bg-yellow-400 rounded-[3rem] p-8 md:p-16 text-center relative overflow-hidden shadow-2xl shadow-yellow-500/20"
      >
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-yellow-300 rounded-full opacity-50 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-orange-300 rounded-full opacity-30 blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-black/5 px-4 py-1.5 rounded-full text-black/80 text-sm font-bold mb-6">
            <Sparkles size={16} />
            Ready to take control?
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
            Switch to Solar, <br className="hidden md:block" />
            Switch to <span className="underline decoration-white/50 underline-offset-8">Reliability.</span>
          </h2>
          
          <p className="text-lg md:text-xl text-slate-800 mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
            Join hundreds of Nigerian families and businesses already saving millions on energy costs. Your journey to 24/7 power starts here.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link href="/quote" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto flex items-center justify-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold hover:bg-slate-800 transition-all hover:shadow-lg active:scale-95 group">
                Get Your Free Quote
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>

            <Link href="/contact" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto flex items-center justify-center gap-3 bg-transparent border-2 border-slate-900 text-slate-900 px-10 py-5 rounded-2xl font-bold hover:bg-slate-900 hover:text-white transition-all active:scale-95">
                <MessageCircle size={20} />
                Talk to Our Team
              </button>
            </Link>
          </div>

          <p className="mt-8 text-sm font-bold text-slate-800/60 uppercase tracking-widest">
            ⚡ Response time: Under 15 minutes
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default CallToAction;

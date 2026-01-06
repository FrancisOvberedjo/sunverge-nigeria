'use client';

import Image from "next/image";
import { motion } from "framer-motion";

const logos = [
  '/trustedby/img1.svg',
  '/trustedby/img2.svg',
  '/trustedby/img3.svg', // Fixed typo from 1mg3 to img3
  '/trustedby/img4.svg',
  '/trustedby/img5.svg',
  '/trustedby/img7.svg',
  '/trustedby/img11.svg',
];

const TrustedBy = () => {
  return (
    <section className="bg-white py-16 border-y border-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Modern Label with Lines */}
        <div className="flex items-center gap-4 mb-12">
          <div className="h-[1px] flex-1 bg-slate-100" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 whitespace-nowrap">
            Powering Excellence with Global Partners
          </span>
          <div className="h-[1px] flex-1 bg-slate-100" />
        </div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 md:gap-12 items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, staggerChildren: 0.1 }}
        >
          {logos.map((logo, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="flex justify-center items-center group"
            >
              <div className="relative w-32 h-12 grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                <Image
                  src={logo}
                  alt={`Partner Logo ${index + 1}`}
                  fill
                  className="object-contain"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TrustedBy;
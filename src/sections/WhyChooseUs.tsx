'use client';

import { motion } from 'framer-motion';
import { 
  Users, 
  Wallet, 
  MapPin, 
  Zap, 
  Headset, 
  Leaf 
} from 'lucide-react';

const features = [
  {
    title: "Experienced Team",
    desc: "Certified professionals with 5+ years of hands-on installation and support in the Nigerian energy sector.",
    icon: <Users className="text-yellow-600" size={24} />,
  },
  {
    title: "Affordable Packages",
    desc: "Flexible pricing models designed to fit your home, business, or budget with zero hidden fees.",
    icon: <Wallet className="text-yellow-600" size={24} />,
  },
  {
    title: "Nationwide Reach",
    desc: "From the bustling streets of Lagos to the landscapes of Bauchi, we serve every corner of Nigeria.",
    icon: <MapPin className="text-yellow-600" size={24} />,
  },
  {
    title: "Fast Installation",
    desc: "Experience a seamless transition to clean energy with installations completed in as little as 48 hours.",
    icon: <Zap className="text-yellow-600" size={24} />,
  },
  {
    title: "After-Sales Support",
    desc: "Dedicated local support teams that are just one phone call away whenever you need assistance.",
    icon: <Headset className="text-yellow-600" size={24} />,
  },
  {
    title: "Eco-Friendly",
    desc: "Join the movement towards a sustainable future by reducing your carbon footprint today.",
    icon: <Leaf className="text-yellow-600" size={24} />,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-slate-50 py-24 px-6" id="why">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight"
          >
            Why Choose Sunverge?
          </motion.h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            We are more than a solar company. We are your partner in building a reliable, 
            cost-effective, and sustainable energy future.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white p-8 rounded-3xl border border-slate-100 hover:border-yellow-200 hover:shadow-xl hover:shadow-yellow-500/5 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-yellow-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-yellow-400 group-hover:text-white transition-colors duration-300">
                <div className="group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {item.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;


'use client';

import { motion } from "framer-motion";
import { 
  ShoppingBag, 
  Wrench, 
  BatteryCharging, 
  BarChart3, 
  Settings, 
  Building2,
  ArrowRight 
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Solar Panel Sales",
    desc: "We supply top-quality, long-lasting solar panels designed for Nigerian weather conditions.",
    icon: <ShoppingBag size={24} />,
  },
  {
    title: "Installation Services",
    desc: "Our technicians handle everything from mounting to wiring, ensuring a safe and efficient setup.",
    icon: <Wrench size={24} />,
  },
  {
    title: "Battery & Inverter Setup",
    desc: "Enjoy 24/7 power with our reliable storage systems — even at night or on cloudy days.",
    icon: <BatteryCharging size={24} />,
  },
  {
    title: "Energy Assessment",
    desc: "Not sure what you need? We'll evaluate your energy usage and recommend the perfect system.",
    icon: <BarChart3 size={24} />,
  },
  {
    title: "Maintenance & Support",
    desc: "We provide regular checkups and fast repairs to keep your system performing at its best.",
    icon: <Settings size={24} />,
  },
  {
    title: "Custom Solutions",
    desc: "Need a setup for a school, estate, or business? We tailor systems to fit your unique needs.",
    icon: <Building2 size={24} />,
  },
];

const Services = () => {
  return (
    <section className="bg-white py-24 px-6" id="services">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-yellow-600 font-bold tracking-widest uppercase text-xs">
              What We Do
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-4 leading-tight">
              Comprehensive Solar <br />
              <span className="text-slate-400">Solutions.</span>
            </h2>
          </div>
          <p className="text-lg text-slate-600 max-w-md leading-relaxed">
            We offer complete solar solutions for homes, businesses, and communities across Nigeria.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:bg-white hover:border-yellow-200 hover:shadow-2xl hover:shadow-yellow-500/10 transition-all duration-500"
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-slate-900 shadow-sm group-hover:bg-yellow-400 group-hover:text-slate-900 transition-colors duration-500 mb-8">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">
                {service.title}
              </h3>
              
              <p className="text-slate-600 leading-relaxed mb-8">
                {service.desc}
              </p>

              <Link 
                href="/quote" 
                className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-yellow-600 transition-colors"
              >
                Learn More
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
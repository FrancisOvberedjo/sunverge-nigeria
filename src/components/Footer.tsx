'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-10 px-6 overflow-hidden relative">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Identity */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 100 100" className="fill-black">
                  <path d="M50 15 L65 50 L50 85 L35 50 Z" />
                </svg>
              </div>
              <span className="font-bold text-2xl text-white tracking-tighter uppercase">
                Sunverge
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed max-w-xs">
              Empowering Nigerian homes and businesses with sustainable energy solutions that last a lifetime.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-tight">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Services', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    href={`/${item.toLowerCase().replace(' ', '-')}`} 
                    className="flex items-center group hover:text-yellow-400 transition-colors"
                  >
                    <ArrowUpRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-tight">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-yellow-500 shrink-0" size={20} />
                <span>Victoria Island, Lagos, Nigeria</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-yellow-500 shrink-0" size={20} />
                <span>+234 812 345 6789</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-yellow-500 shrink-0" size={20} />
                <span>support@sunverge.ng</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Status */}
          <div className="bg-slate-900/50 p-6 rounded-3xl border border-slate-800">
            <h4 className="text-white font-bold mb-2">System Status</h4>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-green-500 font-medium">All systems operational</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Our support team is available 24/7 to handle your energy inquiries.
            </p>
          </div>
        </div>

        {/* Legal & Copyright */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © {currentYear} Sunverge Nigeria. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


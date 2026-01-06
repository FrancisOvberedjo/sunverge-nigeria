'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Contact', href: '/contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
            <svg width="24" height="24" viewBox="0 0 100 100" className="fill-black">
              <path d="M50 15 L65 50 L50 85 L35 50 Z" />
              <circle cx="50" cy="50" r="45" stroke="black" strokeWidth="6" fill="none" />
            </svg>
          </div>
          <span className="font-bold text-2xl tracking-tighter text-slate-900 uppercase">
            Sunverge
          </span>
        </Link>

        {/* Center Nav - Clean & Spaced */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative px-5 py-2 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors group"
            >
              {link.name}
              {/* Modern underline indicator */}
              <span className="absolute inset-x-5 bottom-1 h-0.5 bg-yellow-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </Link>
          ))}
        </div>

        {/* Right Side - CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <Link 
            href="/contact" 
            className="flex items-center gap-2 bg-yellow-400 text-slate-900 px-6 py-2.5 rounded-full text-sm font-bold hover:shadow-[0_8px_20px_-6px_rgba(250,204,21,0.5)] transition-all active:scale-95"
          >
            Get Quote
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden p-2 text-slate-900"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl md:hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-bold text-slate-900 hover:text-yellow-500 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-gray-100" />
              <Link href="/contact" onClick={() => setIsOpen(false)}>
                <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg">
                  Get Quote
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;


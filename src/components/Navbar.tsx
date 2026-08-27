'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, Phone, Sparkles } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppLink, PRODUCT_MESSAGES } from '@/utils/whatsapp';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // ScrollSpy section detector
      const sections = ['home', 'products', 'process', 'experience', 'why-us', 'kitchen', 'delivery'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#home', id: 'home' },
    { name: 'PRODUCTS', href: '#products', id: 'products' },
    { name: 'WHY REEVA', href: '#why-us', id: 'why-us' },
    { name: 'PROCESS', href: '#process', id: 'process' },
    { name: 'CONTACT', href: '#delivery', id: 'delivery' },
  ];

  const headerWhatsAppUrl = getWhatsAppLink(PRODUCT_MESSAGES.general);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'glass-panel py-3 shadow-2xl backdrop-blur-xl border-b border-amber-500/20'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden p-1 bg-gradient-to-br from-amber-400 to-emerald-600 shadow-lg shadow-emerald-950/50 group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/reeva-logo.png"
                alt="REEVA FOODS Logo"
                width={56}
                height={56}
                className="w-full h-full object-cover rounded-full"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-amber-400 to-emerald-300">
                REEVA FOODS
              </span>
              <span className="text-[10px] tracking-widest uppercase text-emerald-400/80 font-medium">
                Premium Frozen Range
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative text-xs tracking-widest font-semibold transition-colors duration-300 py-1 ${
                    isActive ? 'text-amber-400' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-amber-400 to-emerald-400 rounded-full shadow-sm shadow-amber-400/80 animate-pulse" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Contact & WhatsApp Order Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:9326703551"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-semibold hover:border-amber-400/50 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>9326703551</span>
            </a>

            <a
              href={headerWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500 text-white font-bold text-xs tracking-wider shadow-lg shadow-emerald-600/30 hover:shadow-emerald-500/50 hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden flex items-center gap-2 min-h-[44px]"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-300 group-hover:text-white" />
              <span>ORDER ON WHATSAPP</span>
              <span className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href="tel:9326703551"
              className="p-2 rounded-full bg-emerald-900/60 border border-emerald-500/30 text-amber-400 min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl glass-panel text-white hover:text-amber-400 transition-colors focus:outline-none min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-amber-500/20 mt-3 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-bold tracking-wider py-2 border-b border-emerald-900/50 flex items-center justify-between ${
                  activeSection === link.id ? 'text-amber-400 pl-2' : 'text-slate-200'
                }`}
              >
                <span>{link.name}</span>
                <Sparkles className="w-4 h-4 text-emerald-400/50" />
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <a
                href="tel:9326703551"
                className="w-full py-3 rounded-xl bg-emerald-900/60 border border-emerald-500/40 text-center font-bold text-emerald-300 flex items-center justify-center gap-2 min-h-[44px]"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                CALL: 9326703551
              </a>
              <a
                href={headerWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500 text-white font-extrabold text-center shadow-lg shadow-emerald-500/30 flex items-center justify-center gap-2 min-h-[44px] tracking-wider text-xs"
              >
                <WhatsAppIcon className="w-5 h-5 text-white" />
                <span>ORDER ON WHATSAPP</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

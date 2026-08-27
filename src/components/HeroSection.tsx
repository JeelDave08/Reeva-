'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, ShieldCheck, Snowflake } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppLink, PRODUCT_MESSAGES } from '@/utils/whatsapp';

interface HeroSectionProps {
  onExploreClick: () => void;
}

export default function HeroSection({ onExploreClick }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 768) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / (innerWidth / 2);
      const y = (e.clientY - innerHeight / 2) / (innerHeight / 2);
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });

  const cornY = useTransform(smoothScroll, [0, 1], [0, 400]);
  const peasY = useTransform(smoothScroll, [0, 1], [0, 450]);
  const friesY = useTransform(smoothScroll, [0, 1], [0, 500]);
  const heroOpacity = useTransform(smoothScroll, [0, 0.8], [1, 0]);
  const heroScale = useTransform(smoothScroll, [0, 1], [1, 0.9]);

  const generalWhatsAppUrl = getWhatsAppLink(PRODUCT_MESSAGES.general);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-24 pb-16 px-4 bg-gradient-to-b from-[#021710] via-[#05281e] to-[#073628]"
    >
      {/* Dynamic 3D Environment Background & Fog Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[600px] sm:h-[900px] bg-emerald-500/10 rounded-full blur-[140px] animate-pulse-glow" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[120px] animate-pulse" />
        
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full pointer-events-none ${
              i % 2 === 0 ? 'bg-amber-300/60 shadow-[0_0_12px_#fbbf24]' : 'bg-emerald-300/40 shadow-[0_0_10px_#34d399]'
            }`}
            style={{
              width: Math.random() * 6 + 3 + 'px',
              height: Math.random() * 6 + 3 + 'px',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, Math.random() * 30 - 15, 0],
              opacity: [0.2, 0.9, 0.2],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 2,
            }}
          />
        ))}

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[650px] h-[320px] sm:h-[650px] border border-amber-400/20 rounded-full animate-orbit pointer-events-none" />
      </div>

      <motion.div
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
      >
        {/* Left Text & Branding Column */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-panel border border-amber-400/30 mb-6 shadow-xl shadow-emerald-950/60"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border border-amber-400">
              <Image
                src="/reeva-logo.png"
                alt="REEVA Logo"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-300 flex items-center gap-1.5">
              <Snowflake className="w-3.5 h-3.5 text-emerald-400 animate-spin" style={{ animationDuration: '10s' }} />
              REEVA FOODS OFFICIAL
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-extrabold tracking-tight text-white text-4xl sm:text-6xl xl:text-7xl leading-[1.1] mb-4"
          >
            FRESHNESS <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-300 drop-shadow-[0_4px_25px_rgba(251,191,36,0.3)]">
              YOU CAN TRUST
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-xl text-slate-300 max-w-lg mb-8 font-light leading-relaxed"
          >
            Premium Frozen Foods, <br className="hidden sm:inline" />
            <span className="text-emerald-300 font-medium">Made for Every Meal.</span> Experience farm-fresh quality preserved at peak perfection.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={onExploreClick}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-emerald-500 text-slate-950 font-extrabold text-sm tracking-wider shadow-[0_0_30px_rgba(251,191,36,0.4)] hover:shadow-[0_0_45px_rgba(251,191,36,0.7)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 group min-h-[44px]"
            >
              <span>EXPLORE PRODUCTS</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-full glass-panel text-white font-bold text-sm tracking-wider hover:bg-emerald-900/60 hover:border-amber-400/50 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2.5 border border-emerald-500/40 min-h-[44px] group"
            >
              <WhatsAppIcon className="w-5 h-5 text-emerald-400 group-hover:text-white" />
              <span>ORDER ON WHATSAPP</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-10 flex items-center gap-6 text-xs text-slate-400 border-t border-emerald-900/60 pt-6"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Hygienic</span>
            </div>
            <div className="flex items-center gap-2">
              <Snowflake className="w-4 h-4 text-amber-400" />
              <span>Deep Frozen Preservation</span>
            </div>
          </motion.div>
        </div>

        {/* Right 3D Interactive Floating Products Showcase Column */}
        <div className="lg:col-span-6 relative h-[420px] sm:h-[550px] w-full flex items-center justify-center">
          <div className="absolute w-[300px] sm:w-[420px] h-[300px] sm:h-[420px] rounded-full border border-dashed border-amber-400/30 animate-spin pointer-events-none" style={{ animationDuration: '30s' }} />

          <div className="absolute w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

          {/* 3D PRODUCT 1: Sweet Corn */}
          <motion.div
            style={{
              y: cornY,
              x: mousePos.x * 25,
              rotateX: mousePos.y * -15,
              rotateY: mousePos.x * 15,
            }}
            className="absolute top-4 sm:top-8 right-2 sm:right-10 w-44 sm:w-60 z-20 cursor-pointer group"
          >
            <a href={getWhatsAppLink(PRODUCT_MESSAGES['sweet-corn'])} target="_blank" rel="noopener noreferrer" className="block">
              <motion.div
                animate={{
                  y: [0, -12, 0],
                  rotate: [0, 4, 0],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative p-2"
              >
                <div className="relative w-full h-40 sm:h-56 filter drop-shadow-[0_15px_30px_rgba(251,191,36,0.35)] group-hover:scale-110 transition-transform duration-500">
                  <Image
                    src="/sweet-corn.png"
                    alt="3D Sweet Corn"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 glass-panel px-3 py-1 rounded-full text-[10px] font-bold text-amber-300 tracking-wider shadow-lg border border-amber-400/40 flex items-center gap-1.5">
                  <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" />
                  🌽 SWEET CORN
                </div>
              </motion.div>
            </a>
          </motion.div>

          {/* 3D PRODUCT 2: Green Peas */}
          <motion.div
            style={{
              y: peasY,
              x: mousePos.x * -30,
              rotateX: mousePos.y * 20,
              rotateY: mousePos.x * -20,
            }}
            className="absolute top-1/4 left-0 sm:left-4 w-44 sm:w-64 z-30 cursor-pointer group"
          >
            <a href={getWhatsAppLink(PRODUCT_MESSAGES['green-peas'])} target="_blank" rel="noopener noreferrer" className="block">
              <motion.div
                animate={{
                  y: [0, 15, 0],
                  rotate: [0, -5, 0],
                }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="relative p-2"
              >
                <div className="relative w-full h-44 sm:h-60 filter drop-shadow-[0_15px_35px_rgba(34,197,94,0.4)] group-hover:scale-110 transition-transform duration-500">
                  <Image
                    src="/green-peas.png"
                    alt="3D Green Peas Pod"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 glass-panel px-3 py-1 rounded-full text-[10px] font-bold text-emerald-300 tracking-wider shadow-lg border border-emerald-400/40 flex items-center gap-1.5">
                  <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" />
                  🟢 GREEN PEAS
                </div>
              </motion.div>
            </a>
          </motion.div>

          {/* 3D PRODUCT 3: French Fries 6mm */}
          <motion.div
            style={{
              y: friesY,
              x: mousePos.x * 20,
              rotateX: mousePos.y * -10,
              rotateY: mousePos.x * -15,
            }}
            className="absolute bottom-4 sm:bottom-6 right-8 sm:right-16 w-44 sm:w-64 z-20 cursor-pointer group"
          >
            <a href={getWhatsAppLink(PRODUCT_MESSAGES['french-fries'])} target="_blank" rel="noopener noreferrer" className="block">
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 3, 0],
                }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="relative p-2"
              >
                <div className="relative w-full h-40 sm:h-56 filter drop-shadow-[0_15px_35px_rgba(249,115,22,0.4)] group-hover:scale-110 transition-transform duration-500">
                  <Image
                    src="/french-fries.png"
                    alt="3D French Fries 6mm"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 glass-panel px-3 py-1 rounded-full text-[10px] font-bold text-amber-400 tracking-wider shadow-lg border border-amber-500/40 flex items-center gap-1.5">
                  <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" />
                  🍟 FRENCH FRIES 6MM
                </div>
              </motion.div>
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

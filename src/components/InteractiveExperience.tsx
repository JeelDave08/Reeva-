'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Move, Eye, Sparkles } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppLink, PRODUCT_MESSAGES } from '@/utils/whatsapp';

export default function InteractiveExperience() {
  const [activeProduct, setActiveProduct] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const interactiveProducts = [
    {
      id: 'corn',
      name: 'SWEET CORN',
      icon: '🌽',
      image: '/sweet-corn.png',
      color: 'from-amber-400 to-yellow-500',
      glow: 'rgba(251, 191, 36, 0.4)',
      details: 'Crisp, juicy kernels harvested at peak sweetness & IQF frozen.',
      waKey: 'sweet-corn',
    },
    {
      id: 'peas',
      name: 'GREEN PEAS',
      icon: '🟢',
      image: '/green-peas.png',
      color: 'from-emerald-400 to-green-500',
      glow: 'rgba(34, 197, 94, 0.4)',
      details: 'Tender green peas loaded with natural garden freshness.',
      waKey: 'green-peas',
    },
    {
      id: 'mix',
      name: 'MIX VEGETABLES',
      icon: '🥕',
      image: '/mix-veggies.png',
      color: 'from-emerald-400 via-amber-400 to-orange-400',
      glow: 'rgba(249, 115, 22, 0.4)',
      details: 'Vibrant mix of carrots, sweet corn, green peas, and green beans.',
      waKey: 'mix-vegetables',
    },
    {
      id: 'fries',
      name: 'FRENCH FRIES 6MM',
      icon: '🍟',
      image: '/french-fries.png',
      color: 'from-orange-400 to-amber-500',
      glow: 'rgba(245, 158, 11, 0.4)',
      details: '6mm precision golden cut fries for ultimate crunch.',
      waKey: 'french-fries',
    },
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 40;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 40;
    setCursorPos({ x, y });
  };

  const curr = interactiveProducts[activeProduct];
  const currWaUrl = getWhatsAppLink(PRODUCT_MESSAGES[curr.waKey]);

  return (
    <section id="experience" className="relative py-28 px-4 max-w-7xl mx-auto z-20">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass-panel border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-widest mb-4">
          <Move className="w-3.5 h-3.5" />
          INTERACTIVE 3D EXPLORER
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          TOUCH & <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 to-emerald-400">EXPLORE 3D PRODUCT REALM</span>
        </h2>
        <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto mt-3 font-light">
          Move your cursor or tap tabs to tilt, glow, and inspect product details in full 3D space.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
        {interactiveProducts.map((prod, i) => (
          <button
            key={prod.id}
            onClick={() => setActiveProduct(i)}
            className={`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm tracking-wider transition-all duration-300 flex items-center gap-2 min-h-[44px] ${
              activeProduct === i
                ? 'bg-gradient-to-r from-amber-400 to-emerald-500 text-slate-950 shadow-lg shadow-amber-400/30 scale-105'
                : 'glass-panel text-slate-300 hover:text-white hover:border-amber-400/40'
            }`}
          >
            <span>{prod.icon}</span>
            <span>{prod.name}</span>
          </button>
        ))}
      </div>

      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setCursorPos({ x: 0, y: 0 })}
        className="relative w-full max-w-4xl mx-auto rounded-3xl glass-panel p-8 border border-amber-400/30 flex flex-col md:flex-row items-center justify-between overflow-hidden shadow-2xl min-h-[480px]"
      >
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-300"
          style={{
            background: `radial-gradient(600px circle at ${50 + cursorPos.x}% ${50 + cursorPos.y}%, ${curr.glow}, transparent 70%)`,
          }}
        />

        <div className="relative w-full md:w-1/2 h-64 md:h-80 flex items-center justify-center">
          <motion.div
            animate={{
              rotateX: cursorPos.y * -0.8,
              rotateY: cursorPos.x * 0.8,
              x: cursorPos.x * 0.5,
              y: cursorPos.y * 0.5,
            }}
            transition={{ type: 'spring', stiffness: 150, damping: 15 }}
            className="relative w-64 sm:w-80 h-64 sm:h-80 filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)] cursor-grab active:cursor-grabbing"
          >
            <Image
              src={curr.image}
              alt={curr.name}
              fill
              className="object-contain"
              priority
            />
          </motion.div>
        </div>

        <div className="relative z-10 w-full md:w-1/2 text-center md:text-left mt-6 md:mt-0 md:pl-8 space-y-4">
          <span className="inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
            3D PREVIEW MODE
          </span>
          <h3 className="text-3xl font-extrabold text-white tracking-wide">
            {curr.name}
          </h3>
          <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            {curr.details}
          </p>

          <div className="pt-2">
            <a
              href={currWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-105 active:scale-95 transition-all duration-300 min-h-[44px] tracking-wider"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>ORDER ON WHATSAPP</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

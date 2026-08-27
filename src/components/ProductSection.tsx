'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Snowflake, Sparkles } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppLink, PRODUCT_MESSAGES } from '@/utils/whatsapp';

interface Product {
  id: string;
  name: string;
  price: string;
  unit: string;
  pack?: string;
  description: string;
  image: string;
  accentColor: string;
  badge: string;
  messageKey: string;
}

export default function ProductSection() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const products: Product[] = [
    {
      id: 'green-peas',
      name: 'GREEN PEAS',
      price: '₹120/-',
      unit: 'PER KG',
      description: 'Fresh Green Peas preserved at peak crispness',
      image: '/green-peas.png',
      accentColor: 'from-emerald-500 to-green-400',
      badge: 'FARM FRESH',
      messageKey: 'green-peas',
    },
    {
      id: 'sweet-corn',
      name: 'SWEET CORN',
      price: '₹100/-',
      unit: 'PER KG',
      description: 'Premium Golden Sweet Corn with natural juicy sweetness',
      image: '/sweet-corn.png',
      accentColor: 'from-amber-400 to-yellow-500',
      badge: 'GOLDEN HARVEST',
      messageKey: 'sweet-corn',
    },
    {
      id: 'mix-vegetables',
      name: 'MIX VEGETABLES',
      price: '₹140/-',
      unit: 'PER KG',
      description: 'Fresh Mixed Vegetables - Green Peas, Sweet Corn, Carrot & Green Beans',
      image: '/mix-veggies.png',
      accentColor: 'from-emerald-400 via-amber-400 to-orange-400',
      badge: 'PREMIUM BLEND',
      messageKey: 'mix-vegetables',
    },
    {
      id: 'french-fries',
      name: 'FRENCH FRIES 6MM',
      price: '₹350/-',
      unit: 'PER PACKET',
      pack: '2.5 KG PKT',
      description: 'Crispy Golden French Fries 6mm - Restaurant Quality',
      image: '/french-fries.png',
      accentColor: 'from-orange-400 to-amber-500',
      badge: 'EXTRA CRISPY',
      messageKey: 'french-fries',
    },
  ];

  return (
    <section id="products" className="relative py-24 px-4 max-w-7xl mx-auto z-20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-96 bg-emerald-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="text-center mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-widest mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          FROZEN AT PEAK FRESHNESS
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
        >
          OUR <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 to-emerald-400">PREMIUM RANGE</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mt-3 font-light"
        >
          Handpicked, hygienically processed, and deep-frozen to retain maximum nutrition, texture, and flavor.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product, idx) => {
          const isHovered = hoveredCard === product.id;
          const waUrl = getWhatsAppLink(PRODUCT_MESSAGES[product.messageKey]);

          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              onMouseEnter={() => setHoveredCard(product.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="relative group rounded-3xl glass-panel p-6 border border-emerald-500/20 hover:border-amber-400/50 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-2xl glass-panel-hover"
            >
              <div className={`absolute inset-0 bg-gradient-to-b ${product.accentColor} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`} />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-950/80 text-emerald-300 border border-emerald-500/30">
                    {product.badge}
                  </span>
                  <Snowflake className={`w-4 h-4 text-amber-300 transition-transform duration-700 ${isHovered ? 'rotate-180 scale-125' : ''}`} />
                </div>

                <div className="relative w-full h-48 sm:h-52 my-2 flex items-center justify-center">
                  <div className={`absolute w-36 h-36 rounded-full border border-amber-400/20 transition-all duration-500 ${isHovered ? 'scale-125 border-amber-400/50 shadow-[0_0_25px_rgba(251,191,36,0.3)]' : ''}`} />

                  <motion.div
                    animate={
                      isHovered
                        ? {
                            scale: 1.15,
                            y: -12,
                            rotateZ: idx % 2 === 0 ? 4 : -4,
                          }
                        : { scale: 1, y: 0, rotateZ: 0 }
                    }
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="relative w-40 h-40 filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain"
                    />
                  </motion.div>

                  {isHovered && (
                    <>
                      <span className="absolute top-2 left-4 w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                      <span className="absolute bottom-4 right-6 w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    </>
                  )}
                </div>

                <div className="mt-4">
                  <h3 className="font-extrabold text-xl text-white tracking-wide group-hover:text-amber-300 transition-colors">
                    {product.name}
                  </h3>
                  {product.pack && (
                    <span className="inline-block mt-1 text-[11px] font-bold text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-500/30">
                      {product.pack}
                    </span>
                  )}
                  <p className="text-xs text-slate-300 font-light mt-2 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </div>

              {/* Price & Direct WhatsApp Order Action Button */}
              <div className="mt-6 pt-4 border-t border-emerald-900/60 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="block text-2xl font-black text-white group-hover:scale-105 transition-transform">
                      {product.price}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
                      {product.unit}
                    </span>
                  </div>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500 text-white font-black text-xs shadow-lg shadow-emerald-600/30 hover:shadow-emerald-500/50 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 group min-h-[44px] tracking-wider"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>ORDER ON WHATSAPP</span>
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

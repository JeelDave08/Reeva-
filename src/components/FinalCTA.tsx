'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Phone, Snowflake } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppLink, PRODUCT_MESSAGES } from '@/utils/whatsapp';

export default function FinalCTA() {
  const finalWhatsAppUrl = getWhatsAppLink(PRODUCT_MESSAGES.general);

  return (
    <footer className="relative min-h-[85vh] w-full flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#031d14] via-[#02140e] to-[#010a07] pt-24 pb-12 px-4 border-t border-emerald-900/60">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-600/10 rounded-full blur-[180px] animate-pulse-glow" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-amber-400/10 rounded-full blur-[140px]" />

        <motion.div
          className="absolute top-16 left-1/6 text-2xl"
          animate={{ y: [0, -30, 0], rotate: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          🟢
        </motion.div>
        <motion.div
          className="absolute top-28 right-1/5 text-2xl"
          animate={{ y: [0, 25, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 7, repeat: Infinity, delay: 1 }}
        >
          🌽
        </motion.div>
        <motion.div
          className="absolute bottom-32 left-1/4 text-2xl"
          animate={{ y: [0, -25, 0], rotate: [0, 30, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, delay: 0.5 }}
        >
          🍟
        </motion.div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto w-full text-center flex flex-col items-center justify-center my-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full p-2 bg-gradient-to-br from-amber-400 via-amber-500 to-emerald-500 shadow-[0_0_50px_rgba(251,191,36,0.4)]"
        >
          <div className="w-full h-full rounded-full overflow-hidden relative">
            <Image
              src="/reeva-logo.png"
              alt="REEVA FOODS Official Seal"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-3"
        >
          <h2 className="text-4xl sm:text-7xl font-black tracking-tight text-white leading-tight">
            FRESHNESS YOU CAN <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-300">TASTE.</span>
          </h2>
          <p className="text-xl sm:text-2xl text-emerald-300 font-medium tracking-wide">
            Premium Frozen Foods
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-panel border border-amber-400/40 text-amber-300 text-sm font-extrabold uppercase tracking-widest">
            <Snowflake className="w-4 h-4 text-emerald-400" />
            FREE HOME DELIVERY
          </div>

          <div className="block">
            <a
              href="tel:9326703551"
              className="text-3xl sm:text-5xl font-black text-amber-400 hover:text-amber-300 tracking-wider transition-colors inline-flex items-center gap-3"
            >
              <Phone className="w-8 h-8 sm:w-10 sm:h-10 text-emerald-400" />
              <span>9326703551</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a
            href={finalWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-5 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500 text-white font-black text-base sm:text-lg tracking-wider shadow-[0_0_40px_rgba(34,197,94,0.4)] hover:shadow-[0_0_60px_rgba(34,197,94,0.7)] hover:scale-105 active:scale-95 transition-all duration-300 inline-flex items-center gap-3 group min-h-[44px]"
          >
            <WhatsAppIcon className="w-6 h-6 text-white" />
            <span>ORDER ON WHATSAPP</span>
          </a>
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full pt-12 border-t border-emerald-950 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
        <p>© {new Date().getFullYear()} REEVA FOODS. All Rights Reserved.</p>
        <p className="flex items-center gap-2">
          <span>Premium FMCG 3D Frozen Food Experience</span>
          <span className="text-emerald-500">•</span>
          <span className="text-amber-400">9326703551</span>
        </p>
      </div>
    </footer>
  );
}

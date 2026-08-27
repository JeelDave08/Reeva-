'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, Snowflake, ShieldCheck, Award } from 'lucide-react';

export default function WhyReevaSection() {
  const features = [
    {
      icon: Sprout,
      title: 'FARM FRESH',
      description: 'Harvested directly at peak maturity from trusted partner farms to guarantee top nutritional density.',
      color: 'from-emerald-400 to-green-500',
      glow: 'shadow-emerald-500/20',
    },
    {
      icon: Snowflake,
      title: 'FROZEN FOR FRESHNESS',
      description: 'Individual Quick Freezing (IQF) locks in 100% natural texture, vibrant color, and sweet taste.',
      color: 'from-cyan-400 to-blue-500',
      glow: 'shadow-cyan-500/20',
    },
    {
      icon: ShieldCheck,
      title: 'HYGIENICALLY PROCESSED',
      description: 'Processed in state-of-the-art sterile facilities adhering to strict food safety guidelines.',
      color: 'from-amber-400 to-yellow-500',
      glow: 'shadow-amber-500/20',
    },
    {
      icon: Award,
      title: 'PREMIUM QUALITY',
      description: 'Zero added preservatives, zero synthetic colors, and 100% pure natural frozen food excellence.',
      color: 'from-orange-400 to-amber-500',
      glow: 'shadow-orange-500/20',
    },
  ];

  return (
    <section id="why-us" className="relative py-24 px-4 max-w-7xl mx-auto z-20">
      {/* Background Section Ambient Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block px-4 py-1.5 rounded-full glass-panel border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-widest mb-4"
        >
          OUR CORE COMMITMENT
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
        >
          WHY <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 to-emerald-400">REEVA FOODS?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mt-3 font-light"
        >
          Combining modern cold-chain technology with agricultural purity to deliver unmatched excellence.
        </motion.p>
      </div>

      {/* 4 Floating 3D Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -10, scale: 1.03 }}
              className={`glass-panel p-8 rounded-3xl border border-emerald-500/30 hover:border-amber-400/60 shadow-2xl transition-all duration-300 flex flex-col items-center text-center group ${item.glow}`}
            >
              {/* Animated 3D Floating Icon Container */}
              <div className="relative mb-6">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${item.color} p-0.5 shadow-lg group-hover:rotate-6 transition-transform duration-500`}>
                  <div className="w-full h-full bg-slate-950/80 rounded-[14px] flex items-center justify-center">
                    <Icon className="w-10 h-10 text-white group-hover:scale-110 group-hover:text-amber-300 transition-all duration-300 animate-float-slow" />
                  </div>
                </div>
                {/* Floating ambient orb around icon */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-2xl blur-xl opacity-30 group-hover:opacity-70 transition-opacity pointer-events-none`} />
              </div>

              <h3 className="font-extrabold text-xl text-white mb-3 tracking-wide group-hover:text-amber-300 transition-colors">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, ShieldCheck, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export default function ShowcaseSection() {
  const steps = [
    {
      num: '01',
      title: 'FRESH VEGETABLES',
      subtitle: 'Sourced directly from certified organic local farms at peak harvest season.',
      icon: Leaf,
      color: 'from-emerald-400 to-green-500',
    },
    {
      num: '02',
      title: 'CLEANED & WASHED',
      subtitle: 'Triple-stage purified water washing removes all dust, dirt, and impurities.',
      icon: ShieldCheck,
      color: 'from-teal-400 to-cyan-500',
    },
    {
      num: '03',
      title: 'PROCESSED WITH CARE',
      subtitle: 'Automated sorting and precise grading ensures uniform size & premium texture.',
      icon: Sparkles,
      color: 'from-amber-400 to-yellow-500',
    },
    {
      num: '04',
      title: 'IQF QUICK FROZEN',
      subtitle: 'Individually Quick Frozen at -35°C to lock in 100% natural vitamins and moisture.',
      icon: Sparkles,
      color: 'from-blue-400 to-indigo-500',
    },
    {
      num: '05',
      title: 'READY FOR YOUR KITCHEN',
      subtitle: 'Sealed in food-grade protective packets ready for immediate chef-quality cooking.',
      icon: CheckCircle2,
      color: 'from-amber-300 to-emerald-400',
    },
  ];

  return (
    <section id="process" className="relative py-28 px-4 max-w-7xl mx-auto z-20">
      {/* Glow Orbs */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-emerald-400/40 text-emerald-300 text-xs font-bold uppercase tracking-widest mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          3D FROZEN FOOD ECOSYSTEM
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
        >
          FROM FRESHNESS TO <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-300">YOUR FREEZER</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mt-3 font-light leading-relaxed"
        >
          Experience our transparent 5-stage preservation journey ensuring zero compromise on taste or health.
        </motion.p>
      </div>

      {/* 5-Stage Animated Journey Cards */}
      <div className="relative">
        {/* Connecting Timeline Line for Desktop */}
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-400 -translate-y-1/2 shadow-[0_0_15px_rgba(251,191,36,0.5)] z-0" />

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative z-10">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                whileHover={{ scale: 1.05, y: -8 }}
                className="glass-panel p-6 rounded-3xl border border-emerald-500/30 flex flex-col justify-between relative group hover:border-amber-400/60 shadow-xl transition-all duration-300"
              >
                {/* Stage Number Badge */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${step.color} text-slate-950 flex items-center justify-center font-extrabold text-sm shadow-md`}>
                    {step.num}
                  </span>
                  <Icon className="w-6 h-6 text-emerald-400 group-hover:text-amber-300 transition-colors" />
                </div>

                {/* Content */}
                <div>
                  <h3 className="font-extrabold text-lg text-white mb-2 tracking-wide group-hover:text-amber-300 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    {step.subtitle}
                  </p>
                </div>

                {/* Bottom Indicator */}
                <div className="mt-6 pt-3 border-t border-emerald-900/50 flex items-center justify-between text-[11px] text-emerald-400 font-semibold">
                  <span>STAGE {idx + 1}</span>
                  {idx < steps.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400 group-hover:translate-x-1 transition-transform" />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

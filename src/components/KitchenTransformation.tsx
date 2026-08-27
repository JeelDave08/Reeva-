'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Utensils, Sparkles, ChefHat } from 'lucide-react';

export default function KitchenTransformation() {
  const [activeTab, setActiveTab] = useState(0);

  const recipes = [
    {
      id: 'matar',
      title: 'Punjabi Matar Paneer Special',
      ingredient: 'Green Peas 🟢',
      rawImage: '/green-peas.png',
      dishImage: '/matar-dish.png',
      tag: 'RICH INDIAN GRAVY',
      desc: 'Watch frozen green peas transform into an aromatic, rich Punjabi Matar Paneer gravy with steaming hot spices.',
      time: '15 Mins',
    },
    {
      id: 'corn',
      title: 'Butter Roasted Sweet Corn',
      ingredient: 'Sweet Corn 🌽',
      rawImage: '/sweet-corn.png',
      dishImage: '/corn-dish.png',
      tag: 'GOURMET SNACK',
      desc: 'Golden sweet corn kernels tossed in melted butter, lime, and crushed herbs with rising steam.',
      time: '8 Mins',
    },
    {
      id: 'fries',
      title: 'Crispy Golden Fries Platter',
      ingredient: 'French Fries 🍟',
      rawImage: '/french-fries.png',
      dishImage: '/fries-dish.png',
      tag: 'EXTRA CRUNCH',
      desc: '6mm precision cut frozen fries fried to golden perfection, served with chili seasonings and dipping sauce.',
      time: '5 Mins',
    },
  ];

  const current = recipes[activeTab];

  return (
    <section id="kitchen" className="relative py-28 px-4 max-w-7xl mx-auto z-20">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-amber-500/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-widest mb-4"
        >
          <ChefHat className="w-4 h-4 text-emerald-400" />
          CINEMATIC FOOD TRANSFORMATION
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
        >
          FROM FREEZER <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-300">TO TABLE</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mt-3 font-light"
        >
          Witness frozen goodness sizzle into delicious, mouth-watering gourmet dishes in minutes.
        </motion.p>
      </div>

      {/* Recipe Tabs */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {recipes.map((recipe, idx) => (
          <button
            key={recipe.id}
            onClick={() => setActiveTab(idx)}
            className={`px-6 py-3 rounded-full font-bold text-xs sm:text-sm tracking-wider transition-all duration-300 flex items-center gap-2 ${
              activeTab === idx
                ? 'bg-gradient-to-r from-amber-400 to-emerald-500 text-slate-950 shadow-lg shadow-amber-400/30 scale-105'
                : 'glass-panel text-slate-300 hover:text-white border-emerald-500/30'
            }`}
          >
            <span>{recipe.ingredient}</span>
          </button>
        ))}
      </div>

      {/* Culinary Stage Box */}
      <div className="relative w-full rounded-3xl glass-panel p-6 sm:p-10 border border-amber-400/30 shadow-2xl overflow-hidden min-h-[460px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left 3D Transformation Display */}
            <div className="lg:col-span-7 relative h-72 sm:h-96 w-full flex items-center justify-between gap-4">
              {/* Raw Frozen Item */}
              <div className="relative w-1/2 h-full flex flex-col items-center justify-center p-4 glass-panel rounded-2xl border border-emerald-500/30">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 mb-2 bg-emerald-950/80 px-2 py-0.5 rounded">
                  STEP 1: FROZEN PACK
                </span>
                <div className="relative w-36 h-36 sm:w-48 sm:h-48 filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
                  <Image
                    src={current.rawImage}
                    alt="Frozen ingredient"
                    fill
                    className="object-contain animate-float-slow"
                  />
                </div>
              </div>

              {/* Animated Heat Distortion / Steam Transition Arrow */}
              <div className="flex flex-col items-center justify-center z-10">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center font-black shadow-lg shadow-amber-400/40 animate-pulse">
                  <Flame className="w-6 h-6 animate-bounce" />
                </div>
                <span className="text-[10px] font-extrabold text-amber-300 tracking-wider mt-2">
                  COOK & SIZZLE
                </span>
              </div>

              {/* Finished Dish */}
              <div className="relative w-1/2 h-full flex flex-col items-center justify-center p-4 glass-panel rounded-2xl border border-amber-400/40 shadow-xl overflow-hidden">
                {/* Steam particles overlay */}
                <div className="absolute top-4 w-12 h-12 bg-white/20 rounded-full blur-md animate-steam pointer-events-none" />
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-300 mb-2 bg-amber-950/80 px-2 py-0.5 rounded">
                  STEP 2: DELICIOUS DISH
                </span>
                <div className="relative w-36 h-36 sm:w-52 sm:h-52 filter drop-shadow-[0_15px_30px_rgba(251,191,36,0.4)]">
                  <Image
                    src={current.dishImage}
                    alt="Cooked dish"
                    fill
                    className="object-cover rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* Right Recipe & Culinary Info */}
            <div className="lg:col-span-5 text-left space-y-4">
              <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-amber-950/80 text-amber-300 border border-amber-500/40">
                {current.tag}
              </span>

              <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-wide">
                {current.title}
              </h3>

              <p className="text-slate-300 text-sm font-light leading-relaxed">
                {current.desc}
              </p>

              <div className="pt-4 border-t border-emerald-900/60 flex items-center gap-6">
                <div>
                  <span className="text-[10px] uppercase font-bold text-emerald-400 block">COOKING TIME</span>
                  <span className="text-lg font-extrabold text-white">{current.time}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-400 block">PREPARATION NEEDED</span>
                  <span className="text-lg font-extrabold text-white">0 Mins (Pre-washed)</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

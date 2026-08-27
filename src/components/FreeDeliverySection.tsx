'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Truck, Phone, CheckCircle, Clock } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppLink, PRODUCT_MESSAGES } from '@/utils/whatsapp';

export default function FreeDeliverySection() {
  const deliveryWhatsAppUrl = getWhatsAppLink(PRODUCT_MESSAGES.delivery);

  return (
    <section id="delivery" className="relative py-24 px-4 max-w-7xl mx-auto z-20">
      <div className="relative rounded-3xl glass-panel p-8 sm:p-14 border border-amber-400/40 shadow-2xl overflow-hidden bg-gradient-to-br from-[#063326] via-[#094635] to-[#041a13]">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-400/20 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-[140px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-400/50 text-emerald-300 text-xs font-extrabold uppercase tracking-widest"
            >
              <Truck className="w-4 h-4 text-amber-400" />
              DIRECT EXPRESS LOGISTICS
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight"
            >
              FREE HOME <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-300">
                DELIVERY
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-200 text-base sm:text-xl font-light leading-relaxed max-w-lg"
            >
              Freshness Delivered Straight to Your Door step with insulated temperature preservation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="pt-2 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <a
                href="tel:9326703551"
                className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl glass-panel border border-emerald-500/40 text-emerald-300 font-extrabold text-xl tracking-wider hover:border-amber-400/50 transition-all min-h-[44px]"
              >
                <Phone className="w-6 h-6 text-amber-400" />
                <span>9326703551</span>
              </a>

              <a
                href={deliveryWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-5 rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500 text-white font-black text-lg sm:text-xl tracking-wider shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-105 active:scale-95 transition-all duration-300 group min-h-[44px]"
              >
                <WhatsAppIcon className="w-7 h-7 text-white" />
                <span>ORDER ON WHATSAPP</span>
              </a>
            </motion.div>

            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-emerald-300 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-amber-400" />
                <span>Zero Delivery Charges</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Same Day Dispatch</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-72 sm:h-96 w-full flex items-center justify-center">
            <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-amber-400 to-emerald-400 top-1/2 -translate-y-1/2 shadow-[0_0_20px_rgba(251,191,36,0.8)]" />

            <motion.div
              animate={{
                x: [-15, 15, -15],
                y: [0, -10, 0],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-72 sm:w-96 h-72 sm:h-96 filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)]"
            >
              <Image
                src="/delivery-van.png"
                alt="REEVA 3D Delivery Box"
                fill
                className="object-contain"
                priority
              />
            </motion.div>

            <motion.div
              className="absolute left-10 top-1/4 w-3 h-3 bg-emerald-400 rounded-full blur-[1px]"
              animate={{ x: [-50, -100], opacity: [1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute left-20 bottom-1/4 w-2 h-2 bg-amber-400 rounded-full blur-[1px]"
              animate={{ x: [-40, -90], opacity: [1, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: 0.5 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

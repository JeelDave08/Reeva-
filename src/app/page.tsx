'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProductSection from '@/components/ProductSection';
import ShowcaseSection from '@/components/ShowcaseSection';
import InteractiveExperience from '@/components/InteractiveExperience';
import WhyReevaSection from '@/components/WhyReevaSection';
import KitchenTransformation from '@/components/KitchenTransformation';
import FreeDeliverySection from '@/components/FreeDeliverySection';
import FinalCTA from '@/components/FinalCTA';
import CustomCursor from '@/components/CustomCursor';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { getWhatsAppLink, PRODUCT_MESSAGES } from '@/utils/whatsapp';

export default function Home() {
  const handleExplore = () => {
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stickyWaUrl = getWhatsAppLink(PRODUCT_MESSAGES.general);

  return (
    <main className="relative min-h-screen bg-[#041f17] text-slate-100 selection:bg-amber-400 selection:text-slate-950">
      {/* Custom Interactive Floating Cursor */}
      <CustomCursor />

      {/* Global Navbar */}
      <Navbar />

      {/* 1. Cinematic 3D Hero Section */}
      <HeroSection onExploreClick={handleExplore} />

      {/* 2. Interactive 3D Product Range Section */}
      <ProductSection />

      {/* 3. 3D Product Ecosystem Showcase Section */}
      <ShowcaseSection />

      {/* 4. Interactive Product 3D Realm Explorer */}
      <InteractiveExperience />

      {/* 5. Why Reeva Foods Section */}
      <WhyReevaSection />

      {/* 6. Food Transformation Kitchen Section */}
      <KitchenTransformation />

      {/* 7. Free Home Delivery Call CTA Section */}
      <FreeDeliverySection />

      {/* 8. Final Fullscreen Commercial Ending CTA */}
      <FinalCTA />

      {/* Mobile Sticky Bottom Floating WhatsApp Button */}
      <div className="fixed bottom-4 right-4 z-40 md:hidden">
        <a
          href={stickyWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500 text-white font-extrabold text-xs shadow-2xl shadow-emerald-500/50 border border-emerald-300 min-h-[44px]"
        >
          <WhatsAppIcon className="w-5 h-5 text-white" />
          <span>ORDER ON WHATSAPP</span>
        </a>
      </div>
    </main>
  );
}

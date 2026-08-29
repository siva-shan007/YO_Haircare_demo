"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, ShieldCheck, Leaf, ArrowRight, Star } from "lucide-react";

interface HeroProps {
  onShopNow: () => void;
  onDiscoverStory: () => void;
}

export default function Hero({ onShopNow, onDiscoverStory }: HeroProps) {
  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-[#fbf9f3] via-[#f7f4eb] to-[#fbf9f3] py-12 md:py-20 lg:py-24">
      {/* Decorative Botanical Glow Background Elements */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-[#254d37]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#c29b53]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Small Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full badge-herbal text-xs font-semibold uppercase tracking-wider">
              <Leaf className="w-3.5 h-3.5 text-[#254d37]" />
              <span>100% Traditional Ayurvedic Herbal Formula</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif-brand text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#163323] leading-[1.15]">
              Nature’s Care for <br className="hidden sm:inline" />
              <span className="italic font-normal text-[#c29b53]">Healthier, Thicker</span> Hair
            </h1>

            {/* Supporting Subtitle */}
            <p className="text-base sm:text-lg text-[#57655a] max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Infused with 18+ handpicked herbs including Bhringraj, Amla, and Brahmi. Deeply nourishes your scalp, reduces hair fall, and restores natural shine and softness.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onShopNow}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#163323] text-white text-base font-semibold hover:bg-[#254d37] transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onDiscoverStory}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white border border-[#e6dfcf] text-[#163323] text-base font-medium hover:bg-[#f3eee3] transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <span>Discover Our Story</span>
              </button>
            </div>

            {/* Trust Highlights & Rating */}
            <div className="pt-6 border-t border-[#e6dfcf]/60 grid grid-cols-3 gap-3 text-center lg:text-left max-w-lg mx-auto lg:mx-0">
              <div>
                <div className="flex items-center justify-center lg:justify-start text-[#c29b53] mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs font-bold text-[#163323]">4.9 / 5 Rating</p>
                <p className="text-[11px] text-[#57655a]">10,000+ Happy Hair Users</p>
              </div>

              <div className="border-l border-[#e6dfcf] pl-3">
                <div className="flex items-center justify-center lg:justify-start gap-1 text-[#254d37] font-semibold text-xs mb-1">
                  <ShieldCheck className="w-4 h-4" /> 100% Pure
                </div>
                <p className="text-xs font-bold text-[#163323]">No Chemicals</p>
                <p className="text-[11px] text-[#57655a]">Zero Parabens or Mineral Oil</p>
              </div>

              <div className="border-l border-[#e6dfcf] pl-3">
                <div className="flex items-center justify-center lg:justify-start gap-1 text-[#254d37] font-semibold text-xs mb-1">
                  <Sparkles className="w-4 h-4" /> Traditional
                </div>
                <p className="text-xs font-bold text-[#163323]">Sun Infused</p>
                <p className="text-[11px] text-[#57655a]">Authentic Herb Slow Process</p>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Product Showcase */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Glowing Backdrop Circle */}
            <div className="absolute w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] bg-gradient-to-tr from-[#254d37]/20 to-[#c29b53]/20 rounded-full blur-xl"></div>
            
            {/* Main Product Container */}
            <div className="relative w-full max-w-md bg-white/70 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-white/80 shadow-2xl transition-all duration-500 hover:shadow-emerald-950/10">
              <div className="relative w-full h-[340px] sm:h-[400px] rounded-2xl overflow-hidden shadow-inner group">
                <Image
                  src="/product.png"
                  alt="Yaswi Organics Herbal Hair Oil Bottle"
                  fill
                  priority
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating Floating Badge */}
              <div className="absolute -bottom-4 right-4 bg-[#163323] text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 border border-[#c29b53]/40">
                <Leaf className="w-4 h-4 text-[#c29b53]" />
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-wider text-[#c29b53] font-semibold">Authentic Herbal</p>
                  <p className="text-xs font-bold">200ml Glass Bottle</p>
                </div>
              </div>

              <div className="absolute -top-4 -left-4 bg-white text-[#163323] px-3.5 py-2 rounded-xl shadow-lg border border-[#e6dfcf] text-xs font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span>Best Seller</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

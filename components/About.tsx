"use client";

import React from "react";
import Image from "next/image";
import { Leaf, Sprout, Sparkles, Sun, Shield, Heart } from "lucide-react";

export default function About() {
  const benefits = [
    {
      icon: Leaf,
      title: "Herbal Care",
      description: "Natural-inspired herbal hair care crafted with pure botanicals to nourish hair from roots to ends.",
    },
    {
      icon: Sprout,
      title: "Thoughtfully Selected Ingredients",
      description: "Handpicked traditional herbs chosen for their proven purity, vitality, and restorative hair benefits.",
    },
    {
      icon: Sparkles,
      title: "Traditional Wisdom",
      description: "Inspired by centuries-old Ayurvedic oil infusion methods to capture maximum herbal potency.",
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-[#f7f4eb] relative overflow-hidden">
      {/* Background Accent Lines */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#163323]/5 text-[#163323] text-xs font-semibold uppercase tracking-widest">
            <Leaf className="w-3.5 h-3.5 text-[#c29b53]" />
            <span>Our Heritage & Philosophy</span>
          </div>

          <h2 className="font-serif-brand text-4xl sm:text-5xl font-bold text-[#163323]">
            Rooted in Nature
          </h2>

          <p className="text-base sm:text-lg text-[#57655a] leading-relaxed">
            At <strong className="text-[#163323]">Yaswi Organics</strong>, we believe that healthier hair begins at the roots with pure, uncompromised herbal goodness. Our formulas combine traditional Indian botanical wisdom with clean preparation standards to deliver honest, trustworthy hair care for everyday life.
          </p>
        </div>

        {/* 3 Benefit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, idx) => {
            const IconComponent = benefit.icon;
            return (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-[#e6dfcf] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center group"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#163323] text-[#c29b53] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-md">
                  <IconComponent className="w-7 h-7" />
                </div>
                <h3 className="font-serif-brand text-2xl font-bold text-[#163323] mb-3">
                  {benefit.title}
                </h3>
                <p className="text-sm text-[#57655a] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Story & Botanical Ingredients Banner */}
        <div className="bg-[#163323] text-white rounded-3xl p-8 sm:p-12 border border-[#c29b53]/30 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#c29b53]">
                Pure Ayurvedic Craftsmanship
              </span>
              <h3 className="font-serif-brand text-3xl sm:text-4xl font-bold leading-tight">
                Slow Sun-Infused Process for Pure Hair Vitality
              </h3>
              <p className="text-sm sm:text-base text-stone-200 leading-relaxed">
                Every batch of Yaswi Organics Herbal Hair Oil undergoes a gentle, traditional slow-infusion process. Fresh herbs are simmered in pure cold-pressed coconut oil, preserving key nutrients without high heat or harsh chemicals.
              </p>

              <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-[#c29b53]">
                <div className="flex items-center gap-1.5 bg-white/10 px-3.5 py-2 rounded-full backdrop-blur-md">
                  <Sun className="w-4 h-4" /> Sun Dried Herbs
                </div>
                <div className="flex items-center gap-1.5 bg-white/10 px-3.5 py-2 rounded-full backdrop-blur-md">
                  <Shield className="w-4 h-4" /> 100% Toxin-Free
                </div>
                <div className="flex items-center gap-1.5 bg-white/10 px-3.5 py-2 rounded-full backdrop-blur-md">
                  <Heart className="w-4 h-4" /> Handcrafted with Care
                </div>
              </div>
            </div>

            {/* Ingredients Photo Display */}
            <div className="lg:col-span-5 relative">
              <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden border-2 border-[#c29b53]/40 shadow-lg">
                <Image
                  src="/ingredients.png"
                  alt="Raw Herbal Ingredients"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

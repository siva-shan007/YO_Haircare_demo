"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ShoppingBag, Zap, Check, Star, ShieldCheck, Heart, Sparkles, ChevronDown, RefreshCw } from "lucide-react";

export interface ProductItem {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  size: string;
  image: string;
  quantity: number;
}

interface ProductProps {
  onAddToCart: (item: ProductItem) => void;
  onBuyNow: (item: ProductItem) => void;
}

export default function Product({ onAddToCart, onBuyNow }: ProductProps) {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(1); // Default 200ml
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"ingredients" | "benefits" | "howToUse">("ingredients");
  const [addedToast, setAddedToast] = useState(false);

  const sizes = [
    { label: "100 ml", price: 299, originalPrice: 399, save: "25% OFF" },
    { label: "200 ml (Standard)", price: 499, originalPrice: 699, save: "28% OFF", badge: "Most Popular" },
    { label: "500 ml (Family Pack)", price: 999, originalPrice: 1399, save: "29% OFF" },
  ];

  const currentSize = sizes[selectedSizeIndex];

  const productData: ProductItem = {
    id: `yaswi-hair-oil-${currentSize.label.replace(/\s+/g, "-")}`,
    name: "Yaswi Organics Herbal Hair Oil",
    price: currentSize.price,
    originalPrice: currentSize.originalPrice,
    size: currentSize.label,
    image: "/product.png",
    quantity: quantity,
  };

  const handleAddToCart = () => {
    onAddToCart(productData);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 3000);
  };

  const handleBuyNow = () => {
    onBuyNow(productData);
  };

  return (
    <section id="product" className="py-16 md:py-24 bg-[#fbf9f3] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#c29b53]">
            Signature Formulation
          </span>
          <h2 className="font-serif-brand text-3xl sm:text-4xl lg:text-5xl font-bold text-[#163323] mt-2">
            Yaswi Organics Herbal Hair Oil
          </h2>
          <p className="text-[#57655a] text-sm sm:text-base mt-3">
            Handcrafted with authentic traditional Ayurvedic herbs to nourish your scalp from root to tip.
          </p>
        </div>

        {/* Toast Notification */}
        {addedToast && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#163323] text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-[#c29b53]/40 animate-bounce">
            <div className="w-7 h-7 rounded-full bg-[#c29b53] flex items-center justify-center text-white">
              <Check className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-bold">Added to Cart!</p>
              <p className="text-xs text-stone-300">{productData.name} ({productData.size})</p>
            </div>
          </div>
        )}

        {/* Main Product Card Grid */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#e6dfcf] shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Product Image Gallery Side */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative w-full h-[400px] sm:h-[480px] rounded-2xl overflow-hidden bg-[#f7f4eb] border border-[#e6dfcf] group">
              <Image
                src="/product.png"
                alt="Yaswi Organics Herbal Hair Oil Bottle"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-4 left-4 bg-[#c29b53] text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                {currentSize.save}
              </span>
            </div>

            {/* Thumbnail preview indicators */}
            <div className="grid grid-cols-3 gap-3">
              <div className="relative h-24 rounded-xl border-2 border-[#163323] overflow-hidden bg-[#f7f4eb] cursor-pointer">
                <Image src="/product.png" alt="Bottle view" fill className="object-cover" />
              </div>
              <div className="relative h-24 rounded-xl border border-[#e6dfcf] overflow-hidden bg-[#f7f4eb] cursor-pointer hover:border-[#163323] transition-colors">
                <Image src="/ingredients.png" alt="Ingredients view" fill className="object-cover" />
              </div>
              <div className="relative h-24 rounded-xl border border-[#e6dfcf] overflow-hidden bg-[#f7f4eb] cursor-pointer flex items-center justify-center text-center p-2">
                <div className="text-center">
                  <Sparkles className="w-5 h-5 text-[#c29b53] mx-auto mb-1" />
                  <span className="text-[11px] font-bold text-[#163323]">100% Organic</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Side */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Header info */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex text-[#c29b53]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-bold text-[#163323]">4.9</span>
                <span className="text-xs text-[#57655a]">(1,420+ Verified Reviews)</span>
              </div>
              <h3 className="font-serif-brand text-3xl sm:text-4xl font-bold text-[#163323]">
                Herbal Hair Oil
              </h3>
              <p className="text-sm text-[#57655a] mt-2 leading-relaxed">
                A traditional herbal formulation made with rich botanical extracts. Designed to strengthen hair roots, control scalp dryness, and reduce breakage naturally.
              </p>
            </div>

            {/* Price Section */}
            <div className="flex items-baseline gap-3 p-4 rounded-2xl bg-[#f7f4eb] border border-[#e6dfcf]">
              <span className="text-3xl font-bold text-[#163323]">₹{currentSize.price}</span>
              <span className="text-lg text-[#57655a] line-through">₹{currentSize.originalPrice}</span>
              <span className="ml-auto text-xs font-bold text-[#163323] bg-[#c29b53]/20 px-2.5 py-1 rounded-md">
                Inclusive of all taxes
              </span>
            </div>

            {/* Bottle Size Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#163323] mb-2.5">
                Select Bottle Volume:
              </label>
              <div className="grid grid-cols-3 gap-3">
                {sizes.map((size, idx) => (
                  <button
                    key={size.label}
                    onClick={() => setSelectedSizeIndex(idx)}
                    className={`relative p-3 rounded-xl border text-center transition-all ${
                      selectedSizeIndex === idx
                        ? "border-[#163323] bg-[#163323] text-white shadow-md"
                        : "border-[#e6dfcf] bg-white text-[#163323] hover:border-[#163323]"
                    }`}
                  >
                    {size.badge && (
                      <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-[#c29b53] text-white text-[9px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                        {size.badge}
                      </span>
                    )}
                    <div className="text-xs font-bold">{size.label}</div>
                    <div className={`text-sm mt-1 font-semibold ${selectedSizeIndex === idx ? "text-stone-200" : "text-[#57655a]"}`}>
                      ₹{size.price}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#163323] mb-2.5">
                Quantity:
              </label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-[#e6dfcf] rounded-full bg-[#f7f4eb]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center text-lg font-bold text-[#163323] hover:bg-[#e6dfcf] rounded-l-full transition-colors"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-bold text-[#163323]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center text-lg font-bold text-[#163323] hover:bg-[#e6dfcf] rounded-r-full transition-colors"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-[#57655a] font-medium">In Stock • Ready to ship</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-4 px-6 rounded-full bg-white border-2 border-[#163323] text-[#163323] font-bold hover:bg-[#163323] hover:text-white transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={handleBuyNow}
                className="flex-1 py-4 px-6 rounded-full bg-[#163323] text-white font-bold hover:bg-[#254d37] transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <Zap className="w-5 h-5 fill-current text-[#c29b53]" />
                <span>Buy Now</span>
              </button>
            </div>

            {/* Key Information Badges */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#e6dfcf]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#163323]">
                <Check className="w-4 h-4 text-[#c29b53]" />
                <span>Herbal Formulation</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#163323]">
                <Check className="w-4 h-4 text-[#c29b53]" />
                <span>Natural Ingredients</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#163323]">
                <Check className="w-4 h-4 text-[#c29b53]" />
                <span>Hair-Care Focused</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#163323]">
                <Check className="w-4 h-4 text-[#c29b53]" />
                <span>Traditional Recipe</span>
              </div>
            </div>

            {/* Informational Tabs */}
            <div className="pt-4">
              <div className="flex border-b border-[#e6dfcf] gap-6">
                <button
                  onClick={() => setActiveTab("ingredients")}
                  className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
                    activeTab === "ingredients"
                      ? "border-[#163323] text-[#163323]"
                      : "border-transparent text-[#57655a] hover:text-[#163323]"
                  }`}
                >
                  Key Ingredients
                </button>
                <button
                  onClick={() => setActiveTab("benefits")}
                  className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
                    activeTab === "benefits"
                      ? "border-[#163323] text-[#163323]"
                      : "border-transparent text-[#57655a] hover:text-[#163323]"
                  }`}
                >
                  Key Benefits
                </button>
                <button
                  onClick={() => setActiveTab("howToUse")}
                  className={`pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
                    activeTab === "howToUse"
                      ? "border-[#163323] text-[#163323]"
                      : "border-transparent text-[#57655a] hover:text-[#163323]"
                  }`}
                >
                  How To Use
                </button>
              </div>

              <div className="py-4 text-xs text-[#57655a] leading-relaxed">
                {activeTab === "ingredients" && (
                  <p>
                    <strong className="text-[#163323]">Key Botanical Blend:</strong> Bhringraj (King of Hair), Fresh Amla, Brahmi, Curry Leaves, Fenugreek, Neem, Hibiscus petals, infused in pure virgin cold-pressed Coconut & Sesame oil base.
                  </p>
                )}
                {activeTab === "benefits" && (
                  <ul className="list-disc pl-4 space-y-1 text-[#57655a]">
                    <li>Reduces excessive hair fall & strengthens roots</li>
                    <li>Soothes itchy scalp and controls dandruff</li>
                    <li>Restores natural shine, thickness and hair volume</li>
                  </ul>
                )}
                {activeTab === "howToUse" && (
                  <p>
                    Apply a small amount directly to scalp and massage gently using fingertips for 5-10 minutes. Leave overnight or for at least 1 hour before washing with a mild natural shampoo. Use 2-3 times weekly.
                  </p>
                )}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

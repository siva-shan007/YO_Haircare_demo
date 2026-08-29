"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ShoppingBag, Menu, X, Phone, Heart } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigateToProduct: () => void;
}

export default function Navbar({ cartCount, onOpenCart, onNavigateToProduct }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Product", href: "#product" },
    { name: "About", href: "#about" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-[#163323] text-[#fbf9f3] text-xs py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-[#c29b53] animate-pulse"></span>
        <span>Special Offer: Free Express Delivery Across India on Orders Above ₹499!</span>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-40 bg-[#fbf9f3]/90 backdrop-blur-md border-b border-[#e6dfcf] transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo & Name */}
            <a href="#hero" className="flex items-center gap-3 group focus:outline-none">
              <div className="relative w-11 h-11 rounded-full bg-[#163323] p-1 flex items-center justify-center overflow-hidden border border-[#c29b53]/30 shadow-sm group-hover:scale-105 transition-transform duration-300">
                <Image
                  src="/logo.png"
                  alt="Yaswi Organics Logo"
                  width={44}
                  height={44}
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif-brand text-2xl font-bold tracking-tight text-[#163323] leading-none group-hover:text-[#c29b53] transition-colors">
                  Yaswi Organics
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#57655a] font-medium mt-0.5">
                  Herbal Hair Care
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-[#1b241e] hover:text-[#254d37] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#c29b53] hover:after:w-full after:transition-all after:duration-300"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Action Buttons & Cart Icon */}
            <div className="flex items-center gap-4">
              <button
                onClick={onNavigateToProduct}
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#163323] text-[#fbf9f3] text-sm font-medium hover:bg-[#254d37] transition-all shadow-sm hover:shadow-md active:scale-95"
              >
                <span>Buy Hair Oil</span>
              </button>

              {/* Cart Button */}
              <button
                onClick={onOpenCart}
                aria-label="View Shopping Cart"
                className="relative p-2.5 rounded-full text-[#163323] hover:bg-[#f3eee3] transition-colors border border-[#e6dfcf] focus:outline-none"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#c29b53] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm animate-bounce">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className="md:hidden p-2 rounded-lg text-[#163323] hover:bg-[#f3eee3] transition-colors"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#fbf9f3] border-b border-[#e6dfcf] px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-[#163323] hover:bg-[#f3eee3] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateToProduct();
                }}
                className="w-full text-center px-5 py-3 rounded-full bg-[#163323] text-white font-medium shadow-sm hover:bg-[#254d37]"
              >
                Buy Yaswi Hair Oil
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

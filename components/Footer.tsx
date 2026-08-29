"use client";

import React from "react";
import Image from "next/image";
import { Phone, Mail, MapPin, MessageCircle, Heart, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#163323] text-[#fbf9f3] pt-16 pb-12 border-t border-[#c29b53]/20 relative overflow-hidden">
      {/* Decorative Blur Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#c29b53]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-stone-800">
          
          {/* Brand Info Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full bg-[#254d37] p-1 flex items-center justify-center overflow-hidden border border-[#c29b53]/40">
                <Image
                  src="/logo.png"
                  alt="Yaswi Organics Logo"
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <div>
                <span className="font-serif-brand text-2xl font-bold tracking-tight text-white">
                  Yaswi Organics
                </span>
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#c29b53] font-medium">
                  Pure Herbal Hair Care
                </p>
              </div>
            </div>

            <p className="text-sm text-stone-300 max-w-sm leading-relaxed">
              Authentic Indian herbal formulations created to nourish your scalp, strengthen hair roots, and bring back natural shine through traditional herbal care.
            </p>

            {/* Social Buttons: Instagram & WhatsApp */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#254d37] text-white text-xs font-semibold hover:bg-[#c29b53] hover:text-[#163323] transition-all shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>Instagram</span>
              </a>

              <a
                href="https://wa.me/919876543210?text=Hi%20Yaswi%20Organics,%20I%20have%20a%20query%20about%20your%20Herbal%20Hair%20Oil"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-600 transition-all shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif-brand text-lg font-bold text-white tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-stone-300">
              <li>
                <a href="#hero" className="hover:text-[#c29b53] transition-colors">Home</a>
              </li>
              <li>
                <a href="#product" className="hover:text-[#c29b53] transition-colors">Herbal Hair Oil</a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#c29b53] transition-colors">Rooted in Nature (About)</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#c29b53] transition-colors">Customer Reviews</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#c29b53] transition-colors">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-serif-brand text-lg font-bold text-white tracking-wide">
              Get in Touch
            </h4>
            <div className="space-y-3 text-sm text-stone-300">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#c29b53] shrink-0" />
                <span>+91 98765 43210 / +91 91234 56789</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#c29b53] shrink-0" />
                <span>care@yaswiorganics.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#c29b53] shrink-0 mt-1" />
                <span>Yaswi Organics Organic Care Hub, Industrial Estate, Tamil Nadu, India.</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Trust Badges */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>© 2026 Yaswi Organics. All rights reserved.</p>

          <div className="flex items-center gap-2 text-stone-300">
            <ShieldCheck className="w-4 h-4 text-[#c29b53]" />
            <span>100% Secure Razorpay & UPI Payments</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

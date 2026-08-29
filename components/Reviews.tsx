"use client";

import React from "react";
import { Star, CheckCircle, MessageSquareQuote } from "lucide-react";

export default function Reviews() {
  const reviews = [
    {
      name: "Priya Sundaram",
      location: "Chennai, Tamil Nadu",
      rating: 5,
      title: "Noticeable reduction in hair fall!",
      review: "I've been using Yaswi Organics hair oil for 3 weeks now. My hair feels significantly softer, less dry, and the hair fall on my comb has reduced noticeably. Loving the natural herbal aroma!",
      verified: true,
      duration: "Verified Buyer • 3 Weeks Use",
    },
    {
      name: "Ananya Deshmukh",
      location: "Bengaluru, Karnataka",
      rating: 5,
      title: "Authentic herbal feel, non-sticky",
      review: "Most herbal hair oils in the market feel heavy or smell artificial. Yaswi Organics smells genuinely like traditional Bhringraj and Amla. Absorbs easily into the scalp overnight.",
      verified: true,
      duration: "Verified Buyer • 1 Month Use",
    },
    {
      name: "Kavita Sharma",
      location: "Hyderabad, Telangana",
      rating: 5,
      title: "Gives my hair healthy shine & volume",
      review: "My hair used to be dull and frizzy due to hard water. Applying this oil twice a week before wash has given back my hair's natural bounce and softness. Highly recommend!",
      verified: true,
      duration: "Verified Buyer • 2 Months Use",
    },
  ];

  return (
    <section id="reviews" className="py-16 md:py-24 bg-[#fbf9f3] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#c29b53]">
            Customer Testimonials
          </span>
          <h2 className="font-serif-brand text-3xl sm:text-4xl lg:text-5xl font-bold text-[#163323] mt-2">
            Real Stories, Real Results
          </h2>
          <p className="text-[#57655a] text-sm sm:text-base mt-3">
            See how Yaswi Organics Herbal Hair Oil is helping people restore natural hair health.
          </p>

          {/* Average Rating Pill */}
          <div className="inline-flex items-center gap-3 mt-6 bg-white px-5 py-2.5 rounded-full border border-[#e6dfcf] shadow-sm">
            <div className="flex text-[#c29b53]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-sm font-bold text-[#163323]">4.9 out of 5</span>
            <span className="text-xs text-[#57655a] border-l border-[#e6dfcf] pl-3">Over 10,000+ Customers</span>
          </div>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-8 border border-[#e6dfcf] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between relative group"
            >
              {/* Subtle Quote Icon */}
              <MessageSquareQuote className="absolute top-6 right-6 w-8 h-8 text-[#e6dfcf] group-hover:text-[#c29b53]/40 transition-colors" />

              <div className="space-y-4">
                {/* Rating */}
                <div className="flex text-[#c29b53]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Review Title & Text */}
                <h3 className="text-base font-bold text-[#163323] leading-snug">
                  "{rev.title}"
                </h3>
                <p className="text-sm text-[#57655a] leading-relaxed">
                  "{rev.review}"
                </p>
              </div>

              {/* Customer Info Footer */}
              <div className="pt-6 mt-6 border-t border-[#f7f4eb] flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#163323]">{rev.name}</h4>
                  <p className="text-[11px] text-[#57655a]">{rev.location}</p>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  <CheckCircle className="w-3 h-3" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

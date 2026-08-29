"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ShieldCheck, Lock, CheckCircle2, CreditCard, Sparkles } from "lucide-react";
import { ProductItem } from "./Product";

export interface CustomerDetails {
  name: string;
  phone: string;
  email: string;
  address: string;
  pincode: string;
  city: string;
}

interface CheckoutProps {
  isOpen: boolean;
  onBackToCart: () => void;
  items: ProductItem[];
  onPaymentSuccess: (orderDetails: {
    orderId: string;
    customer: CustomerDetails;
    items: ProductItem[];
    amount: number;
  }) => void;
}

export default function Checkout({
  isOpen,
  onBackToCart,
  items,
  onPaymentSuccess,
}: CheckoutProps) {
  const [formData, setFormData] = useState<CustomerDetails>({
    name: "",
    phone: "",
    email: "",
    address: "",
    pincode: "",
    city: "",
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = subtotal >= 499 || subtotal === 0 ? 0 : 49;
  const grandTotal = subtotal + shippingCost;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address || !formData.pincode) {
      setErrorMessage("Please complete all required fields.");
      return;
    }

    setErrorMessage("");
    setIsProcessing(true);

    const generatedOrderId = `YASWI-${Math.floor(100000 + Math.random() * 900000)}`;

    // Check if Razorpay script is loaded on window
    const windowRazorpay = (window as any).Razorpay;

    if (windowRazorpay) {
      const options = {
        key: "rzp_test_YASWI_MOCK_KEY", // Demo key for frontend simulation
        amount: grandTotal * 100, // Amount in paise
        currency: "INR",
        name: "Yaswi Organics",
        description: "Payment for Herbal Hair Care",
        image: "/logo.png",
        order_id: "", // In production, generated via backend API
        handler: function (response: any) {
          setIsProcessing(false);
          onPaymentSuccess({
            orderId: generatedOrderId,
            customer: formData,
            items: items,
            amount: grandTotal,
          });
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        theme: {
          color: "#163323",
        },
        modal: {
          ondismiss: function () {
            setIsProcessing(false);
          },
        },
      };

      try {
        const rzp = new windowRazorpay(options);
        rzp.open();
      } catch (err) {
        // Fallback simulation for offline or mock environment
        simulateSuccessfulPayment(generatedOrderId);
      }
    } else {
      // Fallback simulation for dev environment
      setTimeout(() => {
        simulateSuccessfulPayment(generatedOrderId);
      }, 1500);
    }
  };

  const simulateSuccessfulPayment = (orderId: string) => {
    setIsProcessing(false);
    onPaymentSuccess({
      orderId: orderId,
      customer: formData,
      items: items,
      amount: grandTotal,
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
      <div className="bg-[#fbf9f3] w-full max-w-4xl rounded-3xl border border-[#e6dfcf] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-white border-b border-[#e6dfcf] flex items-center justify-between">
          <button
            onClick={onBackToCart}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#163323] hover:text-[#c29b53] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Cart</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="font-serif-brand text-lg font-bold text-[#163323]">Yaswi Organics</span>
            <span className="text-xs text-[#57655a]">| Checkout</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            <Lock className="w-3.5 h-3.5" />
            <span>Encrypted Payment</span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Customer Address Form */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="font-serif-brand text-2xl font-bold text-[#163323]">
                Delivery Details
              </h3>
              <p className="text-xs text-[#57655a]">Please enter your shipping address for delivery.</p>
            </div>

            {errorMessage && (
              <div className="p-3 bg-red-50 text-red-700 text-xs font-semibold rounded-xl border border-red-200">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handlePayment} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#163323] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Ananya Sundaram"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#e6dfcf] text-sm text-[#163323] focus:outline-none focus:border-[#163323]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#163323] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#e6dfcf] text-sm text-[#163323] focus:outline-none focus:border-[#163323]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#163323] mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#e6dfcf] text-sm text-[#163323] focus:outline-none focus:border-[#163323]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#163323] mb-1">
                  Delivery Address *
                </label>
                <textarea
                  name="address"
                  required
                  rows={2}
                  placeholder="House/Flat No., Street Name, Area, Landmark"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#e6dfcf] text-sm text-[#163323] focus:outline-none focus:border-[#163323]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#163323] mb-1">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    required
                    placeholder="6-digit pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#e6dfcf] text-sm text-[#163323] focus:outline-none focus:border-[#163323]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#163323] mb-1">
                    City / Town
                  </label>
                  <input
                    type="text"
                    name="city"
                    placeholder="e.g. Chennai"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#e6dfcf] text-sm text-[#163323] focus:outline-none focus:border-[#163323]"
                  />
                </div>
              </div>

              {/* Submit Pay Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 rounded-full bg-[#163323] text-white font-bold hover:bg-[#254d37] transition-all shadow-lg flex items-center justify-center gap-2 text-base disabled:opacity-50"
                >
                  {isProcessing ? (
                    <span>Processing Payment via Razorpay...</span>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5 text-[#c29b53]" />
                      <span>Pay ₹{grandTotal} Now</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-[#57655a] text-center pt-2">
                <ShieldCheck className="w-4 h-4 text-[#254d37]" />
                <span>Secured by Razorpay • UPI, GPay, PhonePe, Cards & NetBanking</span>
              </div>
            </form>
          </div>

          {/* Order Summary Side */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-[#e6dfcf] space-y-4 self-start">
            <h4 className="font-serif-brand text-xl font-bold text-[#163323] pb-3 border-b border-[#e6dfcf]">
              Order Summary
            </h4>

            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 items-center">
                  <div className="relative w-14 h-14 rounded-lg bg-[#f7f4eb] overflow-hidden border border-[#e6dfcf] shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-[#163323] line-clamp-1">{item.name}</p>
                    <p className="text-[11px] text-[#57655a]">Qty: {item.quantity} ({item.size})</p>
                  </div>
                  <span className="text-xs font-bold text-[#163323]">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#e6dfcf] space-y-2 text-xs text-[#57655a]">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-bold text-[#163323]">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Charge</span>
                <span className="font-bold text-[#163323]">
                  {shippingCost === 0 ? "FREE" : `₹${shippingCost}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#163323] pt-2 border-t border-[#f7f4eb]">
                <span>Total Amount Payable</span>
                <span className="text-[#163323]">₹{grandTotal}</span>
              </div>
            </div>

            <div className="p-3 bg-[#f7f4eb] rounded-xl border border-[#e6dfcf] text-[11px] text-[#57655a] space-y-1">
              <div className="flex items-center gap-1 font-bold text-[#163323]">
                <Sparkles className="w-3.5 h-3.5 text-[#c29b53]" />
                <span>Yaswi Organics Promise</span>
              </div>
              <p>Dispatch within 24 hours. Estimated delivery in 3 to 5 business days.</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, Leaf, PackageCheck, Home, ArrowRight, ShieldCheck } from "lucide-react";
import { CustomerDetails } from "./Checkout";
import { ProductItem } from "./Product";

interface OrderConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
  orderData: {
    orderId: string;
    customer: CustomerDetails;
    items: ProductItem[];
    amount: number;
  } | null;
}

export default function OrderConfirmation({
  isOpen,
  onClose,
  orderData,
}: OrderConfirmationProps) {
  if (!isOpen || !orderData) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
      <div className="bg-[#fbf9f3] w-full max-w-2xl rounded-3xl border border-[#e6dfcf] shadow-2xl overflow-hidden my-auto p-6 sm:p-10 space-y-6 text-center">
        
        {/* Success Icon */}
        <div className="w-20 h-20 rounded-full bg-[#163323] text-[#c29b53] flex items-center justify-center mx-auto shadow-xl ring-8 ring-[#254d37]/10">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        {/* Heading */}
        <div className="space-y-2">
          <h2 className="font-serif-brand text-3xl sm:text-4xl font-bold text-[#163323]">
            Thank you for your order 🌿
          </h2>
          <p className="text-sm text-[#57655a]">
            Your payment was successful and your order has been placed with Yaswi Organics.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-white rounded-2xl p-6 border border-[#e6dfcf] shadow-sm text-left space-y-4">
          <div className="flex flex-wrap justify-between items-center pb-3 border-b border-[#e6dfcf] gap-2">
            <div>
              <span className="text-[11px] text-[#57655a] uppercase tracking-wider font-semibold">Order ID</span>
              <p className="text-base font-bold text-[#163323]">{orderData.orderId}</p>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-[#57655a] uppercase tracking-wider font-semibold">Total Paid</span>
              <p className="text-base font-bold text-[#163323]">₹{orderData.amount}</p>
            </div>
          </div>

          {/* Items summary */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#163323] uppercase tracking-wider">Ordered Items</span>
            {orderData.items.map((item) => (
              <div key={item.id} className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <Leaf className="w-3.5 h-3.5 text-[#254d37]" />
                  <span className="font-semibold text-[#163323]">{item.name} ({item.size})</span>
                  <span className="text-[#57655a]">x {item.quantity}</span>
                </div>
                <span className="font-bold text-[#163323]">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          {/* Customer Address Details */}
          <div className="pt-3 border-t border-[#f7f4eb] space-y-1 text-xs text-[#57655a]">
            <span className="font-bold text-[#163323] block uppercase tracking-wider">Shipping To:</span>
            <p className="font-semibold text-[#163323]">{orderData.customer.name}</p>
            <p>{orderData.customer.address}, {orderData.customer.city} - {orderData.customer.pincode}</p>
            <p>Phone: {orderData.customer.phone}</p>
          </div>
        </div>

        {/* Estimated Delivery Note */}
        <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-900 flex items-center justify-center gap-2">
          <PackageCheck className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>Estimated Delivery: 3 to 5 Business Days across India.</span>
        </div>

        {/* Close / Continue Shopping Button */}
        <div>
          <button
            onClick={onClose}
            className="w-full py-4 rounded-full bg-[#163323] text-white font-bold hover:bg-[#254d37] transition-all shadow-md flex items-center justify-center gap-2 text-sm"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}

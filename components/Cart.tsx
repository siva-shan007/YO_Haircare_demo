"use client";

import React from "react";
import Image from "next/image";
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Truck } from "lucide-react";
import { ProductItem } from "./Product";

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: ProductItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
}

export default function Cart({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}: CartProps) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeShippingThreshold = 499;
  const shippingCost = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 49;
  const grandTotal = subtotal + shippingCost;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity animate-fadeIn"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#fbf9f3] border-l border-[#e6dfcf] shadow-2xl flex flex-col justify-between">
          
          {/* Cart Header */}
          <div className="p-6 bg-white border-b border-[#e6dfcf] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#163323] text-[#c29b53]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif-brand text-xl font-bold text-[#163323]">Your Cart</h2>
                <p className="text-xs text-[#57655a]">{items.length} {items.length === 1 ? 'Item' : 'Items'} selected</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-[#57655a] hover:bg-[#f3eee3] hover:text-[#163323] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#f3eee3] text-[#57655a] flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8 text-[#254d37]" />
                </div>
                <h3 className="font-serif-brand text-2xl font-bold text-[#163323]">Your cart is empty</h3>
                <p className="text-sm text-[#57655a] max-w-xs mx-auto">
                  Discover nature's authentic hair care with Yaswi Organics Herbal Hair Oil.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-3 rounded-full bg-[#163323] text-white text-sm font-semibold hover:bg-[#254d37] transition-all"
                >
                  Explore Product
                </button>
              </div>
            ) : (
              <>
                {/* Free Shipping Progress Indicator */}
                <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2.5">
                  <Truck className="w-4 h-4 text-emerald-700 shrink-0" />
                  {subtotal >= freeShippingThreshold ? (
                    <span className="font-semibold">🎉 You have unlocked Free Shipping!</span>
                  ) : (
                    <span>Add ₹{freeShippingThreshold - subtotal} more for Free Shipping</span>
                  )}
                </div>

                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl p-4 border border-[#e6dfcf] shadow-sm flex gap-4 items-center"
                  >
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#f7f4eb] shrink-0 border border-[#e6dfcf]">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="flex items-start justify-between">
                        <h4 className="text-sm font-bold text-[#163323] leading-snug">{item.name}</h4>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-[#57655a] hover:text-red-600 transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs text-[#57655a]">Size: {item.size}</p>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center border border-[#e6dfcf] rounded-full bg-[#f7f4eb]">
                          <button
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="w-7 h-7 flex items-center justify-center font-bold text-xs hover:bg-[#e6dfcf] rounded-l-full"
                          >
                            -
                          </button>
                          <span className="w-7 text-center font-bold text-xs text-[#163323]">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="w-7 h-7 flex items-center justify-center font-bold text-xs hover:bg-[#e6dfcf] rounded-r-full"
                          >
                            +
                          </button>
                        </div>

                        <span className="text-sm font-bold text-[#163323]">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          {/* Cart Footer / Checkout Summary */}
          {items.length > 0 && (
            <div className="p-6 bg-white border-t border-[#e6dfcf] space-y-4">
              <div className="space-y-2 text-xs text-[#57655a]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#163323]">₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Delivery</span>
                  <span className="font-semibold text-[#163323]">
                    {shippingCost === 0 ? "FREE" : `₹${shippingCost}`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#163323] pt-2 border-t border-[#f7f4eb]">
                  <span>Total Amount</span>
                  <span className="text-[#163323]">₹{grandTotal}</span>
                </div>
              </div>

              <button
                onClick={onProceedToCheckout}
                className="w-full py-4 rounded-full bg-[#163323] text-white font-bold hover:bg-[#254d37] transition-all shadow-md flex items-center justify-center gap-2 text-sm"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#57655a]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#254d37]" />
                <span>100% Secure Checkout • Razorpay Verified</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Product, { ProductItem } from "@/components/Product";
import About from "@/components/About";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";
import Checkout, { CustomerDetails } from "@/components/Checkout";
import OrderConfirmation from "@/components/OrderConfirmation";

export default function Home() {
  const [cartItems, setCartItems] = useState<ProductItem[]>([
    {
      id: "yaswi-hair-oil-200ml",
      name: "Yaswi Organics Herbal Hair Oil",
      price: 499,
      originalPrice: 699,
      size: "200 ml (Standard)",
      image: "/product.png",
      quantity: 1,
    },
  ]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<{
    orderId: string;
    customer: CustomerDetails;
    items: ProductItem[];
    amount: number;
  } | null>(null);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleAddToCart = (newItem: ProductItem) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.id === newItem.id);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += newItem.quantity;
        return updated;
      }
      return [...prevItems, newItem];
    });
  };

  const handleBuyNow = (newItem: ProductItem) => {
    handleAddToCart(newItem);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as ProductItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handlePaymentSuccess = (orderDetails: {
    orderId: string;
    customer: CustomerDetails;
    items: ProductItem[];
    amount: number;
  }) => {
    setLastOrder(orderDetails);
    setIsCheckoutOpen(false);
    setIsConfirmationOpen(true);
    setCartItems([]); // Reset cart after purchase
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#fbf9f3]">
      {/* 1. Navbar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateToProduct={() => scrollToSection("product")}
      />

      {/* 2. Hero Section */}
      <Hero
        onShopNow={() => scrollToSection("product")}
        onDiscoverStory={() => scrollToSection("about")}
      />

      {/* 3. Product Section */}
      <Product
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      {/* 4. About / Herbal Benefits Section */}
      <About />

      {/* 5. Customer Reviews Section */}
      <Reviews />

      {/* 6. Footer Section */}
      <Footer />

      {/* Cart Drawer */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Checkout Modal */}
      <Checkout
        isOpen={isCheckoutOpen}
        onBackToCart={() => {
          setIsCheckoutOpen(false);
          setIsCartOpen(true);
        }}
        items={cartItems}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* Order Confirmation Modal */}
      <OrderConfirmation
        isOpen={isConfirmationOpen}
        onClose={() => setIsConfirmationOpen(false)}
        orderData={lastOrder}
      />
    </main>
  );
}

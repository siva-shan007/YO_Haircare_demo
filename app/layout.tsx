import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yaswi Organics | Pure Herbal Hair Care & Oils",
  description: "Experience nature's authentic care with Yaswi Organics Herbal Hair Oil. Formulated with traditional Indian herbs like Bhringraj, Amla, and Brahmi for strong, lustrous hair.",
  keywords: ["Herbal Hair Oil", "Yaswi Organics", "Natural Hair Care", "Ayurvedic Hair Oil", "Bhringraj Oil", "Amla Hair Care"],
  openGraph: {
    title: "Yaswi Organics - Pure Herbal Hair Care",
    description: "Nature's Care for Healthier Hair. 100% Traditional Herbal Formulation.",
    images: ["/product.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Razorpay script checkout integration support */}
        <script src="https://checkout.razorpay.com/v1/checkout.js" async></script>
      </head>
      <body className="min-h-screen flex flex-col antialiased selection:bg-[#254d37] selection:text-white">
        {children}
      </body>
    </html>
  );
}

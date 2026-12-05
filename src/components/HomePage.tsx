"use client";

import { useState } from "react";
import { About } from "@/components/About";
import { CartDrawer } from "@/components/CartDrawer";
import { CheckoutModal } from "@/components/CheckoutModal";
import { Customizer } from "@/components/Customizer";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { MenuCatalog } from "@/components/MenuCatalog";
import { Navbar } from "@/components/Navbar";
import { Outlets } from "@/components/Outlets";
import { Toast } from "@/components/Toast";
import { CartProvider, useCart } from "@/lib/cart-context";
import type { BaseDrinkId } from "@/types";

interface LandingPageContentProps {
  currentYear: number;
}

function LandingPageContent({ currentYear }: LandingPageContentProps) {
  const { closeCart } = useCart();
  const [requestedBase, setRequestedBase] = useState<BaseDrinkId | null>(null);
  const [customizeRequestId, setCustomizeRequestId] = useState(0);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderCode, setOrderCode] = useState<string | null>(null);
  const [orderDate, setOrderDate] = useState<string | null>(null);

  const handleCustomize = (baseId: BaseDrinkId) => {
    setRequestedBase(baseId);
    setCustomizeRequestId((currentId) => currentId + 1);

    window.setTimeout(() => {
      document
        .getElementById("racik")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const handleCheckout = () => {
    const now = new Date();
    const datePart = [
      String(now.getFullYear()).slice(2),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("");
    const randomPart = Math.floor(100 + Math.random() * 900);

    setOrderCode(`KK-${datePart}-${randomPart}`);
    setOrderDate(
      new Intl.DateTimeFormat("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(now),
    );
    closeCart();
    setIsCheckoutOpen(true);
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Customizer
          key={customizeRequestId}
          requestedBase={requestedBase}
        />
        <MenuCatalog onCustomize={handleCustomize} />
        <Outlets />
      </main>
      <Footer currentYear={currentYear} />

      <CartDrawer onCheckout={handleCheckout} />
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        orderCode={orderCode}
        orderDate={orderDate}
      />
      <Toast />
    </>
  );
}

export function KopiLekohHome({ currentYear }: { currentYear: number }) {
  return (
    <CartProvider>
      <LandingPageContent currentYear={currentYear} />
    </CartProvider>
  );
}

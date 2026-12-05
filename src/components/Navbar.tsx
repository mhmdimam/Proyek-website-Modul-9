"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useCart } from "@/lib/cart-context";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Menu", href: "#menu" },
  { label: "Racik Sendiri", href: "#racik" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Lokasi", href: "#lokasi" },
];

export function Navbar() {
  const { itemCount, openCart } = useCart();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#racik");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSection(`#${visibleEntry.target.id}`);
        }
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0.05, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        isScrolled
          ? "border-espresso/10 bg-cream/90 shadow-[0_12px_35px_-30px_rgba(28,25,23,0.45)] backdrop-blur-xl"
          : "border-transparent bg-cream/70 backdrop-blur-md",
      )}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <a
          href="#beranda"
          className="rounded-sm"
          aria-label="Kopi Lekoh, kembali ke atas"
        >
          <BrandLogo />
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "relative rounded-full px-4 py-2.5 text-[13px] font-semibold tracking-wide transition-colors",
                activeSection === item.href
                  ? "text-espresso"
                  : "text-muted hover:text-espresso",
              )}
            >
              {item.label}
              {activeSection === item.href ? (
                <motion.span
                  layoutId="navbar-active-link"
                  className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-caramel"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="#racik"
            className="hidden items-center gap-2 rounded-full bg-espresso px-4 py-2.5 text-[13px] font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-espresso-soft sm:inline-flex"
          >
            Racik sekarang
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Buka keranjang, ${itemCount} item`}
            className="relative grid h-11 w-11 place-items-center rounded-full border border-espresso/10 bg-paper text-espresso transition hover:-translate-y-0.5 hover:border-caramel/40 hover:text-caramel"
          >
            <ShoppingBag className="h-[19px] w-[19px]" />
            <AnimatePresence initial={false}>
              {itemCount > 0 ? (
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 22 }}
                  className="absolute -right-1 -top-1 grid min-h-5 min-w-5 place-items-center rounded-full border-2 border-cream bg-caramel px-1 text-[10px] font-extrabold leading-none text-white"
                >
                  {itemCount > 99 ? "99+" : itemCount}
                </motion.span>
              ) : null}
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setIsMobileOpen((isOpen) => !isOpen)}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileOpen ? "Tutup menu" : "Buka menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-espresso/10 bg-paper text-espresso transition hover:border-caramel/40 lg:hidden"
          >
            {isMobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-espresso/10 bg-cream/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto grid w-full max-w-6xl gap-1 px-5 py-4 sm:px-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.045 }}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold transition",
                    activeSection === item.href
                      ? "bg-sand/80 text-espresso"
                      : "text-muted hover:bg-sand/50 hover:text-espresso",
                  )}
                >
                  {item.label}
                  <ArrowUpRight className="h-4 w-4 text-caramel" />
                </motion.a>
              ))}
              <a
                href="#racik"
                onClick={() => setIsMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-espresso px-4 py-3.5 text-sm font-semibold text-cream"
              >
                Mulai racik minuman
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

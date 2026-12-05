"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Coffee,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatRupiah } from "@/lib/utils";

interface CartDrawerProps {
  onCheckout: () => void;
}

export function CartDrawer({ onCheckout }: CartDrawerProps) {
  const {
    isCartOpen,
    closeCart,
    items,
    itemCount,
    subtotal,
    incrementItem,
    decrementItem,
    removeItem,
  } = useCart();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isCartOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };

    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 120);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [isCartOpen, closeCart]);

  return (
    <AnimatePresence>
      {isCartOpen ? (
        <motion.div
          key="cart-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={closeCart}
          className="fixed inset-0 z-[70] bg-espresso/45 backdrop-blur-[3px]"
          aria-hidden="true"
        />
      ) : null}

      {isCartOpen ? (
        <motion.aside
          key="cart-drawer"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", stiffness: 320, damping: 34 }}
          className="fixed inset-y-0 right-0 z-[80] flex w-full max-w-md flex-col border-l border-espresso/10 bg-cream shadow-drawer"
        >
            <div className="flex items-center justify-between gap-4 border-b border-espresso/10 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-espresso text-cream">
                  <ShoppingBag className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h2
                    id="cart-drawer-title"
                    className="font-display text-xl font-semibold tracking-[-0.03em] text-espresso"
                  >
                    Keranjangmu
                  </h2>
                  <p className="mt-0.5 text-[10px] font-medium text-muted">
                    {itemCount === 0
                      ? "Belum ada racikan"
                      : `${itemCount} item siap dipesan`}
                  </p>
                </div>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeCart}
                aria-label="Tutup keranjang"
                className="grid h-10 w-10 place-items-center rounded-full border border-espresso/10 bg-paper text-muted transition hover:border-caramel/30 hover:text-espresso"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 sm:px-6">
              {items.length === 0 ? (
                <div className="flex min-h-full flex-col items-center justify-center py-16 text-center">
                  <span className="relative grid h-24 w-24 place-items-center rounded-full bg-sand/70 text-caramel">
                    <ShoppingBag className="h-9 w-9" strokeWidth={1.4} />
                    <span className="absolute -right-1 top-3 grid h-7 w-7 place-items-center rounded-full bg-paper text-matcha shadow-sm">
                      <Coffee className="h-3.5 w-3.5" />
                    </span>
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.03em] text-espresso">
                    Masih kosong, nih.
                  </h3>
                  <p className="mt-2 max-w-[260px] text-[12px] leading-5 text-muted">
                    Yuk pilih menu favorit atau racik minumanmu sendiri dulu.
                  </p>
                  <a
                    href="#menu"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-3 text-xs font-bold text-cream transition hover:-translate-y-0.5 hover:bg-espresso-soft"
                  >
                    Jelajahi menu
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 22 }}
                      transition={{ duration: 0.22 }}
                      className="border-b border-espresso/10 py-5 last:border-0"
                    >
                      <div className="flex gap-3.5">
                        <span
                          className={
                            item.kind === "custom"
                              ? "grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-matcha-light text-matcha"
                              : "grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sand text-caramel"
                          }
                        >
                          {item.kind === "custom" ? (
                            <Sparkles className="h-5 w-5" />
                          ) : (
                            <Coffee className="h-5 w-5" />
                          )}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="text-[13px] font-extrabold leading-4 text-espresso">
                                {item.name}
                              </h3>
                              {item.kind === "custom" ? (
                                <span className="mt-1 inline-flex rounded-full bg-matcha-light px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.08em] text-matcha">
                                  Racikan custom
                                </span>
                              ) : (
                                <span className="mt-1 inline-flex rounded-full bg-sand px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.08em] text-mocha">
                                  {item.category === "coffee"
                                    ? "Coffee"
                                    : item.category === "non-coffee"
                                      ? "Non-coffee"
                                      : "Pastry"}
                                </span>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Hapus ${item.name}`}
                              className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-muted/60 transition hover:bg-[#F6E4DE] hover:text-[#A34C37]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          {item.customization ? (
                            <div className="mt-2 space-y-0.5 text-[9.5px] leading-4 text-muted">
                              <p>
                                {item.customization.sizeName} ·{" "}
                                {item.customization.milkName}
                              </p>
                              <p>
                                {item.customization.sugarName} ·{" "}
                                {item.customization.iceName}
                              </p>
                              {item.customization.toppingNames.length > 0 ? (
                                <p className="text-caramel">
                                  + {item.customization.toppingNames.join(", ")}
                                </p>
                              ) : null}
                            </div>
                          ) : null}

                          <div className="mt-2.5 flex items-center justify-between gap-3">
                            <span className="text-[11px] font-bold text-espresso">
                              {formatRupiah(item.unitPrice * item.quantity)}
                              <span className="ml-1 text-[8.5px] font-medium text-muted">
                                ({formatRupiah(item.unitPrice)})
                              </span>
                            </span>

                            <div className="flex items-center gap-1 rounded-full border border-espresso/10 bg-paper p-1">
                              <button
                                type="button"
                                onClick={() => decrementItem(item.id)}
                                disabled={item.quantity <= 1}
                                aria-label={`Kurangi jumlah ${item.name}`}
                                className="grid h-6 w-6 place-items-center rounded-full text-muted transition hover:bg-sand disabled:cursor-not-allowed disabled:opacity-30"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-5 text-center text-[10px] font-extrabold text-espresso">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => incrementItem(item.id)}
                                aria-label={`Tambah jumlah ${item.name}`}
                                className="grid h-6 w-6 place-items-center rounded-full text-muted transition hover:bg-sand hover:text-espresso"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {items.length > 0 ? (
              <div className="border-t border-espresso/10 bg-paper/70 px-5 py-5 backdrop-blur sm:px-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-muted">
                      Subtotal
                    </p>
                    <p className="mt-0.5 font-display text-[1.75rem] font-semibold tracking-[-0.03em] text-espresso">
                      {formatRupiah(subtotal)}
                    </p>
                  </div>
                  <span className="rounded-full bg-matcha-light px-2.5 py-1.5 text-[9px] font-bold text-matcha">
                    Tanpa biaya layanan
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onCheckout}
                  className="group mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-5 py-3.5 text-sm font-bold text-cream transition hover:-translate-y-0.5 hover:bg-espresso-soft"
                >
                  Pesan Sekarang
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>

                <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[9px] text-muted">
                  <Sparkles className="h-3 w-3 text-caramel" />
                  Pesanan dibuat segar setelah dikonfirmasi
                </p>
              </div>
            ) : null}
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}

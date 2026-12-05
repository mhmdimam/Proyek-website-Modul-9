"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  MapPin,
  ReceiptText,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatRupiah } from "@/lib/utils";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderCode: string | null;
  orderDate: string | null;
}

async function copyToClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

export function CheckoutModal({
  isOpen,
  onClose,
  orderCode,
  orderDate,
}: CheckoutModalProps) {
  const { items, subtotal, itemCount } = useCart();
  const [isCopied, setIsCopied] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const copyTimer = useRef<number | null>(null);

  const handleClose = useCallback(() => {
    setIsCopied(false);
    onClose();
  }, [onClose]);

  const orderMessage = useMemo(() => {
    const lines = items.map((item, index) => {
      const customization = item.customization;
      const details = customization ? `\n   ${customization.sizeName} · ${customization.milkName} · ${customization.sugarName} · ${customization.iceName}${
            customization.toppingNames.length > 0 ? `\n   Topping: ${customization.toppingNames.join(", ")}`
              : ""
          }`
        : "";

      return `${index + 1}. ${item.name} x${item.quantity} — ${formatRupiah(
        item.unitPrice * item.quantity,
      )}${details}`;
    });

    return [
      "Halo Kopi Lekoh! Saya ingin memesan:",
      "",
      ...lines,
      "",
      `Subtotal: ${formatRupiah(subtotal)}`,
      `Jumlah item: ${itemCount}`,
      `Kode pesanan: ${orderCode ?? "-"}`,
      "",
      "Pesanan diambil di Cabang Pusat. Terima kasih!",
    ].join("\n");
  }, [items, subtotal, itemCount, orderCode]);

  const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(
    orderMessage,
  )}`;

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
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
  }, [isOpen, handleClose]);

  useEffect(() => {
    return () => {
      if (copyTimer.current) {
        window.clearTimeout(copyTimer.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await copyToClipboard(orderMessage);
      setIsCopied(true);

      if (copyTimer.current) {
        window.clearTimeout(copyTimer.current);
      }

      copyTimer.current = window.setTimeout(() => {
        setIsCopied(false);
      }, 2200);
    } catch {
      setIsCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="checkout-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-espresso/55 p-3 backdrop-blur-[4px] sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 330, damping: 32 }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92svh] w-full max-w-lg flex-col overflow-hidden rounded-[1.9rem] border border-espresso/10 bg-cream shadow-2xl"
          >
            <div className="relative overflow-hidden bg-espresso px-5 py-5 text-cream sm:px-6">
              <div
                aria-hidden="true"
                className="absolute -right-12 -top-16 h-40 w-40 rounded-full bg-caramel/35 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-grain-light opacity-45"
              />
              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-cream/15 bg-cream/10">
                      <ReceiptText className="h-4 w-4 text-[#E7B582]" />
                    </span>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-cream/55">
                      Ringkasan pesanan
                    </span>
                  </div>
                  <h2
                    id="checkout-title"
                    className="mt-3 font-display text-[1.8rem] font-semibold leading-none tracking-[-0.035em]"
                  >
                    Siap dikirim.
                  </h2>
                  <p className="mt-2 text-[11px] text-cream/55">
                    Periksa kembali racikanmu sebelum memesan.
                  </p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Tutup ringkasan pesanan"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-cream/15 text-cream/70 transition hover:bg-cream/10 hover:text-cream"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-cream/10 pt-3.5 text-[9px]">
                <span className="text-cream/45">
                  No.{" "}
                  <span className="font-bold text-cream/85">
                    {orderCode ?? "-"}
                  </span>
                </span>
                <span className="text-cream/45">
                  Tanggal{" "}
                  <span className="font-bold text-cream/85">
                    {orderDate ?? "Hari ini"}
                  </span>
                </span>
                <span className="text-cream/45">
                  Tipe{" "}
                  <span className="font-bold text-cream/85">Pickup</span>
                </span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              <div className="rounded-2xl border border-espresso/10 bg-paper p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3 border-b border-dashed border-espresso/15 pb-3">
                  <div>
                    <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-caramel">
                      Kopi Lekoh
                    </p>
                    <p className="mt-0.5 text-[10px] text-muted">
                      Cabang Pusat • Kota Garut
                    </p>
                  </div>
                  <span className="rounded-full bg-matcha-light px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-[0.08em] text-matcha">
                    {itemCount} item
                  </span>
                </div>

                <div className="divide-y divide-dashed divide-espresso/10">
                  {items.map((item) => (
                    <div key={item.id} className="py-3.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 gap-2.5">
                          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sand text-[9px] font-extrabold text-caramel">
                            {item.quantity}
                          </span>
                          <div className="min-w-0">
                            <p className="text-[11px] font-extrabold text-espresso">
                              {item.name}
                            </p>
                            {item.customization ? (
                              <p className="mt-1 text-[9px] leading-4 text-muted">
                                {item.customization.sizeName} ·{" "}
                                {item.customization.milkName} ·{" "}
                                {item.customization.sugarName} ·{" "}
                                {item.customization.iceName}
                                {item.customization.toppingNames.length > 0 ? (
                                  <span className="block text-caramel">
                                    + {item.customization.toppingNames.join(", ")}
                                  </span>
                                ) : null}
                              </p>
                            ) : (
                              <p className="mt-1 text-[9px] text-muted">
                                {formatRupiah(item.unitPrice)} / item
                              </p>
                            )}
                          </div>
                        </div>
                        <span className="shrink-0 text-[10px] font-bold text-espresso">
                          {formatRupiah(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 border-t border-dashed border-espresso/15 pt-3.5">
                  <div className="flex items-center justify-between text-[10px] text-muted">
                    <span>Subtotal</span>
                    <span className="font-semibold text-espresso">
                      {formatRupiah(subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-muted">
                    <span>Biaya layanan</span>
                    <span className="font-semibold text-matcha">Gratis</span>
                  </div>
                  <div className="flex items-end justify-between gap-4 border-t border-espresso/10 pt-3">
                    <div>
                      <p className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-muted">
                        Total bayar
                      </p>
                      <p className="mt-0.5 font-display text-2xl font-semibold tracking-[-0.03em] text-espresso">
                        {formatRupiah(subtotal)}
                      </p>
                    </div>
                    <span className="flex items-center gap-1 text-[9px] font-semibold text-muted">
                      <MapPin className="h-3 w-3 text-caramel" />
                      Ambil di outlet
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-4 flex items-start gap-2 rounded-xl bg-sand/60 px-3.5 py-3 text-[10px] leading-4 text-mocha">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-caramel" />
                Pesanan akan dikonfirmasi via WhatsApp. Waktu penyajian sekitar
                10–15 menit setelah konfirmasi.
              </p>
            </div>

            <div className="border-t border-espresso/10 bg-paper/75 px-5 py-4 backdrop-blur sm:px-6">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-espresso/15 bg-paper px-4 py-3 text-[11px] font-extrabold text-espresso transition hover:-translate-y-0.5 hover:border-caramel/40"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-matcha" strokeWidth={3} />
                      Tersalin!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-caramel" />
                      Salin rincian
                    </>
                  )}
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-matcha px-4 py-3 text-[11px] font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#406b4d]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Kirim via WhatsApp
                </a>
              </div>
              <p className="mt-2.5 text-center text-[8.5px] text-muted">
                Pembayaran dilakukan saat pengambilan pesanan.
              </p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

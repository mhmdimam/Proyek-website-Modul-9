"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, X } from "lucide-react";
import { useCart } from "@/lib/cart-context";

export function Toast() {
  const { notice, dismissNotice } = useCart();

  useEffect(() => {
    if (!notice) return;

    const timer = window.setTimeout(() => {
      dismissNotice();
    }, 3400);

    return () => window.clearTimeout(timer);
  }, [notice, dismissNotice]);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-5 z-[110] flex justify-center sm:bottom-7 sm:left-auto sm:right-7 sm:justify-end"
    >
      <AnimatePresence mode="wait">
        {notice ? (
          <motion.div
            key={notice.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl border border-espresso/10 bg-espresso px-4 py-3.5 text-cream shadow-2xl"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-matcha text-white">
              <CircleCheck className="h-[18px] w-[18px]" />
            </span>
            <p className="flex-1 text-sm font-medium leading-snug">
              {notice.message}
            </p>
            <button
              type="button"
              onClick={dismissNotice}
              aria-label="Tutup notifikasi"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-cream/60 transition hover:bg-cream/10 hover:text-cream"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

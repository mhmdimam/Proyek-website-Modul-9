"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Coffee,
  Croissant,
  CupSoda,
  Plus,
  SlidersHorizontal,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { ProductArt } from "@/components/ProductArt";
import { categoryFilters, menuItems } from "@/data/menu";
import { useCart } from "@/lib/cart-context";
import { cn, formatRupiah } from "@/lib/utils";
import type {
  BaseDrinkId,
  CategoryFilter,
  MenuItem,
} from "@/types";

interface MenuCatalogProps {
  onCustomize: (baseId: BaseDrinkId) => void;
}

const filterIcons: Record<CategoryFilter, LucideIcon> = {
  all: Sparkles,
  coffee: Coffee,
  "non-coffee": CupSoda,
  pastry: Croissant,
};

export function MenuCatalog({ onCustomize }: MenuCatalogProps) {
  const { addMenuItem } = useCart();
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [addedItemId, setAddedItemId] = useState<string | null>(null);
  const feedbackTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (feedbackTimer.current) {
        window.clearTimeout(feedbackTimer.current);
      }
    };
  }, []);

  const filteredItems = useMemo(
    () =>
      activeFilter === "all"
        ? menuItems
        : menuItems.filter((item) => item.category === activeFilter),
    [activeFilter],
  );

  const handleQuickAdd = (item: MenuItem) => {
    addMenuItem(item);
    setAddedItemId(item.id);

    if (feedbackTimer.current) {
      window.clearTimeout(feedbackTimer.current);
    }

    feedbackTimer.current = window.setTimeout(() => {
      setAddedItemId(null);
    }, 1400);
  };

  return (
    <section
      id="menu"
      className="relative scroll-mt-20 overflow-hidden bg-cream py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -right-32 top-44 h-80 w-80 rounded-full bg-caramel/8 blur-3xl"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-caramel">
              Katalog Menu
            </p>
            <h2 className="mt-3 font-display text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.045em] text-espresso sm:text-5xl lg:text-[3.4rem]">
              Favorit yang{" "}
              <span className="italic text-matcha">selalu dicari.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[14px] leading-6 text-muted sm:text-[15px] sm:leading-7">
              Signature coffee, non-coffee, dan pastry yang dipanggang setiap
              pagi. Pilih langsung atau kustomisasi minuman favoritmu.
            </p>
          </div>

          <span className="self-start rounded-full border border-espresso/10 bg-paper px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-mocha shadow-sm sm:self-auto">
            {filteredItems.length} pilihan tersedia
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filter kategori menu"
          className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2"
        >
          {categoryFilters.map((filter) => {
            const Icon = filterIcons[filter.id];
            const isActive = filter.id === activeFilter;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "relative inline-flex shrink-0 items-center gap-2 overflow-hidden rounded-full px-4 py-2.5 text-[11px] font-extrabold tracking-wide transition-colors",
                  isActive ? "text-cream" : "text-muted hover:text-espresso",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="catalog-filter-pill"
                    className="absolute inset-0 rounded-full bg-espresso shadow-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : (
                  <span className="absolute inset-0 rounded-full border border-espresso/10 bg-paper" />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10 hidden sm:inline">
                  {filter.label}
                </span>
                <span className="relative z-10 sm:hidden">
                  {filter.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredItems.map((item) => {
              const isAdded = addedItemId === item.id;
              return (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, y: -8 }}
                  transition={{
                    duration: 0.32,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col overflow-hidden rounded-[1.65rem] border border-espresso/10 bg-paper transition-shadow duration-300 hover:shadow-soft"
                >
                  <ProductArt item={item} />

                  <div className="flex flex-1 flex-col p-4.5 sm:p-5">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-sand/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.07em] text-mocha"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="mt-3 font-display text-[1.35rem] font-semibold tracking-[-0.03em] text-espresso">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-[1.65] text-muted">
                      {item.description}
                    </p>

                    <div className="mt-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-muted/70">
                          Mulai dari
                        </p>
                        <p className="mt-0.5 font-display text-xl font-semibold tracking-[-0.02em] text-espresso">
                          {formatRupiah(item.price)}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {item.baseId ? (
                          <button
                            type="button"
                            onClick={() => {
                              if (item.baseId) onCustomize(item.baseId);
                            }}
                            aria-label={`Kustomisasi ${item.name}`}
                            title="Kustomisasi minuman"
                            className="grid h-9 w-9 place-items-center rounded-full border border-espresso/10 bg-cream/60 text-mocha transition hover:-translate-y-0.5 hover:border-caramel/40 hover:text-caramel"
                          >
                            <SlidersHorizontal className="h-3.5 w-3.5" />
                          </button>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(item)}
                          aria-label={`Tambah ${item.name} ke keranjang`}
                          className={cn(
                            "inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[10px] font-extrabold transition duration-300 hover:-translate-y-0.5",
                            isAdded
                              ? "bg-matcha text-white"
                              : "bg-espresso text-cream hover:bg-espresso-soft",
                          )}
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {isAdded ? (
                              <motion.span
                                key="added"
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
                                className="flex items-center gap-1.5"
                              >
                                <Check className="h-3 w-3" strokeWidth={3} />
                                Ditambah
                              </motion.span>
                            ) : (
                              <motion.span
                                key="add"
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
                                className="flex items-center gap-1.5"
                              >
                                <Plus className="h-3 w-3" />
                                Tambah
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="mt-8 flex items-center justify-center gap-2 text-center text-[11px] text-muted">
          <Sparkles className="h-3.5 w-3.5 text-caramel" />
          Semua minuman bisa diracik ulang sesuai seleramu.
        </div>
      </div>
    </section>
  );
}

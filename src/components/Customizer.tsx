"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Circle,
  Cloud,
  Coffee,
  Droplets,
  Leaf,
  Milk,
  RotateCcw,
  ShoppingBag,
  Snowflake,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { DynamicCup } from "@/components/DynamicCup";
import {
  baseDrinks,
  iceLevels,
  milks,
  sizes,
  sugarLevels,
  toppings,
} from "@/data/menu";
import { useCart } from "@/lib/cart-context";
import { cn, formatRupiah } from "@/lib/utils";
import type {
  BaseDrinkId,
  IceId,
  MilkId,
  SizeId,
  SugarId,
  ToppingId,
  ToppingVisual,
} from "@/types";

interface CustomizerProps {
  requestedBase: BaseDrinkId | null;
}

const toppingIcons: Record<ToppingVisual, LucideIcon> = {
  foam: Cloud,
  boba: Circle,
  caramel: Droplets,
  shot: Coffee,
};

const sectionHeadingClass =
  "text-[11px] font-extrabold uppercase tracking-[0.16em] text-espresso";

function StepHeading({
  number,
  title,
  description,
  id,
}: {
  number: string;
  title: string;
  description?: string;
  id: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-espresso/10 bg-sand text-[9px] font-extrabold text-caramel">
        {number}
      </span>
      <span>
        <h3 id={id} className={sectionHeadingClass}>
          {title}
        </h3>
        {description ? (
          <p className="mt-1 text-[11px] leading-4 text-muted">{description}</p>
        ) : null}
      </span>
    </div>
  );
}

export function Customizer({ requestedBase }: CustomizerProps) {
  const { addCustomDrink, itemCount, openCart } = useCart();
  const [baseId, setBaseId] = useState<BaseDrinkId>(
    requestedBase ?? "signature-espresso",
  );
  const [sizeId, setSizeId] = useState<SizeId>("regular");
  const [milkId, setMilkId] = useState<MilkId>("fresh-milk");
  const [sugarId, setSugarId] = useState<SugarId>("half-sugar");
  const [iceId, setIceId] = useState<IceId>("normal-ice");
  const [selectedToppingIds, setSelectedToppingIds] = useState<ToppingId[]>([
    "cheese-foam",
  ]);
  const [isAdded, setIsAdded] = useState(false);
  const feedbackTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (feedbackTimer.current) {
        window.clearTimeout(feedbackTimer.current);
      }
    };
  }, []);

  const selectedBase =
    baseDrinks.find((base) => base.id === baseId) ?? baseDrinks[0];
  const selectedSize = sizes.find((size) => size.id === sizeId) ?? sizes[0];
  const selectedMilk = milks.find((milk) => milk.id === milkId) ?? milks[0];
  const selectedSugar =
    sugarLevels.find((sugar) => sugar.id === sugarId) ?? sugarLevels[0];
  const selectedIce =
    iceLevels.find((ice) => ice.id === iceId) ?? iceLevels[0];
  const selectedToppings = toppings.filter((topping) =>
    selectedToppingIds.includes(topping.id),
  );

  const totalPrice =
    selectedBase.price +
    selectedSize.price +
    selectedMilk.price +
    selectedToppings.reduce((total, topping) => total + topping.price, 0);

  const toggleTopping = (toppingId: ToppingId) => {
    setSelectedToppingIds((currentToppings) =>
      currentToppings.includes(toppingId)
        ? currentToppings.filter((id) => id !== toppingId)
        : [...currentToppings, toppingId],
    );
  };

  const resetCustomizer = () => {
    setBaseId("signature-espresso");
    setSizeId("regular");
    setMilkId("fresh-milk");
    setSugarId("half-sugar");
    setIceId("normal-ice");
    setSelectedToppingIds(["cheese-foam"]);
    setIsAdded(false);
  };

  const handleAddToCart = () => {
    addCustomDrink({
      name: selectedBase.name,
      unitPrice: totalPrice,
      customization: {
        baseName: selectedBase.name,
        sizeName: `${selectedSize.name} · ${selectedSize.volume}`,
        milkName: selectedMilk.name,
        sugarName: `${selectedSugar.name} sugar`,
        iceName: selectedIce.name,
        toppingNames: selectedToppings.map((topping) => topping.name),
      },
    });

    setIsAdded(true);

    if (feedbackTimer.current) {
      window.clearTimeout(feedbackTimer.current);
    }

    feedbackTimer.current = window.setTimeout(() => {
      setIsAdded(false);
    }, 1600);
  };

  return (
    <section
      id="racik"
      className="relative scroll-mt-20 overflow-hidden bg-[#F2EAE0] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-caramel/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-matcha/10 blur-3xl"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-grain opacity-40" />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-caramel">
              Racik Sendiri
            </p>
            <h2 className="mt-3 font-display text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.045em] text-espresso sm:text-5xl lg:text-[3.4rem]">
              Minumanmu, <span className="italic text-caramel">aturanmu.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[14px] leading-6 text-muted sm:text-[15px] sm:leading-7">
              Pilih base, atur level gula dan es, lalu tambahkan topping
              favoritmu. Lihat perubahannya langsung di gelas.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-espresso/10 bg-paper/70 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-mocha shadow-sm backdrop-blur sm:self-auto">
            <span className="h-2 w-2 rounded-full bg-matcha pulse-dot" />
            Live preview
          </div>
        </div>

        <div className="mt-10 grid items-start gap-5 lg:grid-cols-[0.88fr_1.12fr] lg:gap-6">
          <div className="lg:sticky lg:top-24">
            <div className="relative overflow-hidden rounded-[2.2rem] bg-espresso p-5 text-cream shadow-soft sm:p-6">
              <motion.div
                aria-hidden="true"
                key={`glow-${selectedBase.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.18 }}
                transition={{ duration: 0.7 }}
                className="absolute -right-16 top-8 h-64 w-64 rounded-full blur-3xl"
                style={{ backgroundColor: selectedBase.accent }}
              />
              <div aria-hidden="true" className="absolute inset-0 bg-grain-light opacity-40" />
              <div className="relative flex items-center justify-between gap-4">
                <span className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.17em] text-cream/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#92C49D] pulse-dot" />
                  Racikanmu
                </span>
                <span className="rounded-full border border-cream/15 bg-cream/5 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-cream/55">
                  {selectedBase.category === "coffee" ? "Coffee" : "Non-coffee"}
                </span>
              </div>

              <div className="relative mt-1 sm:mt-2">
                <DynamicCup
                  base={selectedBase}
                  size={selectedSize}
                  milk={selectedMilk}
                  sugar={selectedSugar}
                  ice={selectedIce}
                  toppings={selectedToppings}
                />
              </div>

              <div className="relative -mt-2 rounded-2xl border border-cream/10 bg-cream/[0.055] p-4 backdrop-blur">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={selectedBase.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="font-display text-xl font-semibold tracking-[-0.025em] text-cream">
                        {selectedBase.name}
                      </p>
                      <p className="mt-1 text-[10.5px] leading-4 text-cream/55">
                        {selectedBase.note}
                      </p>
                    </div>
                    <span className="mt-1 text-right text-[10px] font-semibold text-cream/55">
                      {selectedSize.volume}
                      <span className="mt-0.5 block text-[9px] font-medium text-cream/35">
                        {selectedIce.name}
                      </span>
                    </span>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-cream/10 px-2.5 py-1 text-[9px] font-semibold text-cream/70">
                    {selectedSize.name}
                  </span>
                  <span className="rounded-full bg-cream/10 px-2.5 py-1 text-[9px] font-semibold text-cream/70">
                    {selectedMilk.name}
                  </span>
                  <span className="rounded-full bg-cream/10 px-2.5 py-1 text-[9px] font-semibold text-cream/70">
                    {selectedSugar.name} sugar
                  </span>
                  {selectedToppings.map((topping) => (
                    <motion.span
                      key={topping.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-full bg-caramel/25 px-2.5 py-1 text-[9px] font-semibold text-[#F7D6B9]"
                    >
                      {topping.name}
                    </motion.span>
                  ))}
                </div>
              </div>

              <p className="relative mt-3 flex items-center justify-center gap-1.5 text-center text-[9px] font-medium text-cream/35">
                <Sparkles className="h-3 w-3" />
                Dibuat segar setiap pesanan
              </p>
            </div>
          </div>

          <div className="rounded-[2.2rem] border border-espresso/10 bg-paper p-5 shadow-card sm:p-7 lg:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-espresso/10 pb-4">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-caramel">
                  Drink builder
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold tracking-[-0.025em] text-espresso">
                  Bangun rasamu
                </h3>
              </div>
              <button
                type="button"
                onClick={resetCustomizer}
                className="inline-flex items-center gap-1.5 rounded-full border border-espresso/10 px-3 py-2 text-[10px] font-bold text-muted transition hover:border-caramel/30 hover:text-caramel"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>

            <div className="mt-6" role="group" aria-labelledby="base-drink-heading">
              <StepHeading
                number="01"
                title="Pilih base drink"
                description="Harga dasar mengikuti pilihanmu."
                id="base-drink-heading"
              />
              <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                {baseDrinks.map((base) => {
                  const isSelected = base.id === baseId;
                  return (
                    <button
                      key={base.id}
                      type="button"
                      onClick={() => setBaseId(base.id)}
                      aria-pressed={isSelected}
                      className={cn(
                        "group relative flex items-start gap-3 rounded-2xl border p-3.5 text-left transition duration-200",
                        isSelected
                          ? "border-caramel/60 bg-[#FCF4EB] shadow-[0_8px_24px_-20px_rgba(194,109,58,0.9)]"
                          : "border-espresso/10 bg-cream/40 hover:border-caramel/30 hover:bg-cream/80",
                      )}
                    >
                      <span
                        className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/50 shadow-sm"
                        style={{
                          background: `linear-gradient(145deg, ${base.accent}, ${base.color})`,
                        }}
                      >
                        <Coffee className="h-4 w-4 text-white/90" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[12px] font-extrabold leading-4 text-espresso">
                          {base.name}
                        </span>
                        <span className="mt-1 block text-[10px] font-semibold text-caramel">
                          {formatRupiah(base.price)}
                        </span>
                      </span>
                      {isSelected ? (
                        <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-caramel text-white">
                          <Check className="h-2.5 w-2.5" strokeWidth={3} />
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7" role="group" aria-labelledby="size-heading">
              <StepHeading number="02" title="Ukuran" id="size-heading" />
              <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                {sizes.map((size) => {
                  const isSelected = size.id === sizeId;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSizeId(size.id)}
                      aria-pressed={isSelected}
                      className={cn(
                        "rounded-2xl border p-3.5 text-left transition duration-200",
                        isSelected
                          ? "border-caramel/60 bg-[#FCF4EB]"
                          : "border-espresso/10 bg-cream/40 hover:border-caramel/30",
                      )}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-extrabold text-espresso">
                          {size.name}
                        </span>
                        {isSelected ? (
                          <Check className="h-3.5 w-3.5 text-caramel" strokeWidth={3} />
                        ) : null}
                      </span>
                      <span className="mt-1 flex items-center justify-between gap-2 text-[10px]">
                        <span className="text-muted">{size.volume}</span>
                        <span className="font-semibold text-caramel">
                          {size.price === 0
                            ? "Termasuk"
                            : `+${formatRupiah(size.price)}`}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7" role="group" aria-labelledby="milk-heading">
              <StepHeading
                number="03"
                title="Jenis susu"
                description="Pilih yang paling cocok dengan perutmu."
                id="milk-heading"
              />
              <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
                {milks.map((milk) => {
                  const isSelected = milk.id === milkId;
                  return (
                    <button
                      key={milk.id}
                      type="button"
                      onClick={() => setMilkId(milk.id)}
                      aria-pressed={isSelected}
                      className={cn(
                        "rounded-2xl border p-3 text-left transition duration-200",
                        isSelected
                          ? "border-caramel/60 bg-[#FCF4EB]"
                          : "border-espresso/10 bg-cream/40 hover:border-caramel/30",
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className="grid h-6 w-6 place-items-center rounded-full border border-espresso/5"
                          style={{ backgroundColor: milk.creamColor }}
                        >
                          <Milk className="h-3 w-3 text-mocha" />
                        </span>
                        <span className="text-[11px] font-extrabold text-espresso">
                          {milk.name}
                        </span>
                      </span>
                      <span className="mt-2 block text-[10px] font-semibold text-caramel">
                        {milk.price === 0
                          ? "Termasuk"
                          : `+${formatRupiah(milk.price)}`}
                      </span>
                      <span className="mt-0.5 block text-[9px] leading-3.5 text-muted">
                        {milk.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 grid gap-7 sm:grid-cols-2 sm:gap-5">
              <div role="group" aria-labelledby="sugar-heading">
                <StepHeading number="04" title="Level gula" id="sugar-heading" />
                <div className="mt-3.5 grid grid-cols-3 gap-1.5 rounded-2xl border border-espresso/10 bg-cream/60 p-1.5">
                  {sugarLevels.map((sugar) => {
                    const isSelected = sugar.id === sugarId;
                    return (
                      <button
                        key={sugar.id}
                        type="button"
                        onClick={() => setSugarId(sugar.id)}
                        aria-pressed={isSelected}
                        className={cn(
                          "rounded-xl px-1 py-2 text-[11px] font-extrabold transition",
                          isSelected
                            ? "bg-espresso text-cream shadow-sm"
                            : "text-muted hover:text-espresso",
                        )}
                      >
                        {sugar.name}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-[9.5px] text-muted">
                  <Leaf className="h-3 w-3 text-matcha" />
                  {selectedSugar.description}
                </p>
              </div>

              <div role="group" aria-labelledby="ice-heading">
                <StepHeading number="05" title="Level es" id="ice-heading" />
                <div className="mt-3.5 grid grid-cols-3 gap-1.5 rounded-2xl border border-espresso/10 bg-cream/60 p-1.5">
                  {iceLevels.map((ice) => {
                    const isSelected = ice.id === iceId;
                    return (
                      <button
                        key={ice.id}
                        type="button"
                        onClick={() => setIceId(ice.id)}
                        aria-pressed={isSelected}
                        className={cn(
                          "rounded-xl px-1 py-2 text-[10px] font-extrabold transition",
                          isSelected
                            ? "bg-espresso text-cream shadow-sm"
                            : "text-muted hover:text-espresso",
                        )}
                      >
                        {ice.name}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-[9.5px] text-muted">
                  <Snowflake className="h-3 w-3 text-[#5C8D9D]" />
                  {selectedIce.description}
                </p>
              </div>
            </div>

            <div className="mt-7" role="group" aria-labelledby="topping-heading">
              <StepHeading
                number="06"
                title="Topping"
                description="Bisa pilih lebih dari satu."
                id="topping-heading"
              />
              <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                {toppings.map((topping) => {
                  const isSelected = selectedToppingIds.includes(topping.id);
                  const ToppingIcon = toppingIcons[topping.visual];
                  return (
                    <button
                      key={topping.id}
                      type="button"
                      onClick={() => toggleTopping(topping.id)}
                      aria-pressed={isSelected}
                      className={cn(
                        "group flex items-start gap-3 rounded-2xl border p-3 text-left transition duration-200",
                        isSelected
                          ? "border-matcha/50 bg-[#F3F7F0]"
                          : "border-espresso/10 bg-cream/40 hover:border-matcha/30 hover:bg-cream/80",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full transition",
                          isSelected
                            ? "bg-matcha text-white"
                            : "bg-sand text-caramel",
                        )}
                      >
                        <ToppingIcon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-extrabold text-espresso">
                            {topping.name}
                          </span>
                          <span
                            className={cn(
                              "grid h-4 w-4 shrink-0 place-items-center rounded-[5px] border transition",
                              isSelected
                                ? "border-matcha bg-matcha text-white"
                                : "border-espresso/20 bg-paper",
                            )}
                          >
                            {isSelected ? (
                              <Check className="h-2.5 w-2.5" strokeWidth={3} />
                            ) : null}
                          </span>
                        </span>
                        <span className="mt-0.5 block text-[9.5px] leading-3.5 text-muted">
                          {topping.description}
                        </span>
                        <span className="mt-1 block text-[9.5px] font-bold text-caramel">
                          +{formatRupiah(topping.price)}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 rounded-[1.6rem] border border-espresso/10 bg-[#F7F0E7] p-4 sm:p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-muted">
                    Total racikan
                  </p>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={totalPrice}
                      initial={{ opacity: 0, y: 7 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -7 }}
                      transition={{ duration: 0.18 }}
                      className="mt-1 font-display text-[2rem] font-semibold leading-none tracking-[-0.035em] text-espresso"
                    >
                      {formatRupiah(totalPrice)}
                    </motion.p>
                  </AnimatePresence>
                  <p className="mt-1.5 text-[10px] text-muted">
                    {selectedBase.name} · {selectedSize.name} ·{" "}
                    {selectedMilk.name}
                    {selectedToppings.length > 0
                      ? ` · ${selectedToppings.length} topping`
                      : ""}
                  </p>
                </div>
                <p className="flex items-center gap-1.5 text-[10px] font-semibold text-muted">
                  <ShoppingBag className="h-3.5 w-3.5 text-caramel" />
                  {itemCount} item di keranjang
                </p>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isAdded}
                className={cn(
                  "group relative mt-4 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-3.5 text-sm font-bold transition duration-300",
                  isAdded
                    ? "bg-matcha text-white"
                    : "bg-espresso text-cream hover:-translate-y-0.5 hover:bg-espresso-soft",
                )}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isAdded ? (
                    <motion.span
                      key="added"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex items-center gap-2"
                    >
                      <Check className="h-4 w-4" strokeWidth={3} />
                      Masuk keranjang!
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex items-center gap-2"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Tambah Racikan ke Keranjang
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <button
                type="button"
                onClick={openCart}
                className="mt-2.5 flex w-full items-center justify-center gap-1.5 text-[10px] font-semibold text-muted transition hover:text-caramel"
              >
                Lihat keranjang
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

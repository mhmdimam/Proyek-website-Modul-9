"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Sparkles, Star } from "lucide-react";
import { HeroArt } from "@/components/HeroArt";

const avatarColors = ["#C26D3A", "#4D7C5B", "#6F4A36"];
const avatarInitials = ["N", "A", "S"];

export function Hero() {
  return (
    <section
      id="beranda"
      className="relative isolate scroll-mt-[72px] overflow-hidden bg-cream"
    >
      <div
        aria-hidden="true"
        className="absolute -left-36 top-20 h-80 w-80 rounded-full bg-[#DCE7D3]/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-40 top-0 h-[34rem] w-[34rem] rounded-full bg-caramel/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grain opacity-60"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-6 sm:px-8 sm:pt-8 lg:grid-cols-[1.03fr_0.97fr] lg:gap-6 lg:pb-24 lg:pt-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-espresso/10 bg-paper/80 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-mocha shadow-sm backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-matcha opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-matcha" />
            </span>
            Kedai kopi lokal  Garut
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 font-display text-[2.85rem] font-semibold leading-[0.98] tracking-[-0.05em] text-espresso sm:text-6xl lg:text-[5.15rem]"
          >
            Racik rasamu,
            <span className="mt-1 block italic text-caramel sm:mt-2">
              temukan ceritamu.
              <svg
                aria-hidden="true"
                viewBox="0 0 420 20"
                preserveAspectRatio="none"
                className="mt-1 h-3 w-[88%] overflow-visible text-caramel/35"
              >
                <motion.path
                  d="M4 14 C104 3 245 4 416 11"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-7 max-w-[35rem] text-[15px] leading-7 text-muted sm:text-base sm:leading-8"
          >
            Dari espresso single-origin sampai matcha ceremonial, semua
            diracik segar dengan bahan yang kami kenal baik.{" "}
            <span className="font-semibold text-espresso">
              Kamu pilih rasanya, kami jaga kualitasnya.
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#racik"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-espresso px-6 py-3.5 text-sm font-semibold text-cream shadow-[0_14px_28px_-16px_rgba(28,25,23,0.8)] transition duration-300 hover:-translate-y-0.5 hover:bg-espresso-soft"
            >
              <Sparkles className="h-4 w-4 text-[#E8B98A]" />
              Mulai Racik Minuman
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#menu"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-espresso/15 bg-paper/70 px-6 py-3.5 text-sm font-semibold text-espresso backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-caramel/40 hover:bg-paper"
            >
              Lihat Katalog
              <ArrowRight className="h-4 w-4 text-caramel transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.44 }}
            className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            <div className="flex items-center">
              <div className="flex -space-x-2.5">
                {avatarInitials.map((initial, index) => (
                  <span
                    key={initial}
                    className="grid h-8 w-8 place-items-center rounded-full border-2 border-cream text-[10px] font-extrabold text-cream"
                    style={{ backgroundColor: avatarColors[index] }}
                  >
                    {initial}
                  </span>
                ))}
                <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-cream bg-sand text-[9px] font-extrabold text-espresso">
                  +2k
                </span>
              </div>
              <div className="ml-3">
                <div className="flex items-center gap-0.5 text-caramel">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-3 w-3 fill-current"
                      strokeWidth={0}
                    />
                  ))}
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-muted">
                  Dipercaya 2.400+ pecinta kopi
                </p>
              </div>
            </div>

            <span className="hidden h-8 w-px bg-espresso/10 sm:block" />

            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-espresso">
                2 outlet
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                Kota Garut & Tarogong
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[510px] lg:order-2"
        >
          <HeroArt />
        </motion.div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream to-transparent"
      />
    </section>
  );
}

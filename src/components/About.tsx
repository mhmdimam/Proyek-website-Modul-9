"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  Bean,
  Leaf,
  MapPin,
  Quote,
  Sparkles,
} from "lucide-react";

const values = [
  {
    icon: Bean,
    title: "Bahan yang kami kenal",
    description:
      "Biji kopi dipilih langsung dari roastery lokal, matcha dari Uji, dan susu dari peternak sekitar.",
  },
  {
    icon: Sparkles,
    title: "Racikan yang personal",
    description:
      "Level gula, jenis susu, sampai topping bisa kamu atur. Tidak ada racikan yang salah.",
  },
  {
    icon: Leaf,
    title: "Ruang yang hangat",
    description:
      "Dua outlet kecil yang nyaman untuk kerja, ngobrol, atau sekadar menikmati sore.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function About() {
  return (
    <section
      id="tentang"
      className="relative scroll-mt-0 overflow-hidden bg-cream py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -right-24 top-20 h-64 w-64 rounded-full bg-matcha/10 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.96fr_1.04fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-2 mx-auto w-full max-w-[460px] lg:order-1"
        >
          <div className="relative overflow-hidden rounded-[2.4rem] bg-espresso px-7 pb-7 pt-8 text-cream shadow-soft sm:px-9 sm:pb-9 sm:pt-10">
            <div
              aria-hidden="true"
              className="absolute -right-14 -top-14 h-52 w-52 rounded-full bg-caramel/25 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-16 -left-8 h-44 w-44 rounded-full bg-matcha/30 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-grain-light opacity-70"
            />
            <Bean
              aria-hidden="true"
              className="absolute -bottom-10 -right-8 h-48 w-48 -rotate-12 text-cream/[0.045]"
              strokeWidth={1}
            />

            <div className="relative">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-cream/55">
                  <span className="h-1.5 w-1.5 rounded-full bg-caramel" />
                  Sejak 2019
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-cream/60">
                  <MapPin className="h-3 w-3" />
                  Garut
                </span>
              </div>

              <Quote className="mt-9 h-8 w-8 fill-caramel/20 text-caramel" />

              <p className="mt-4 font-display text-[1.65rem] font-medium leading-[1.25] tracking-[-0.025em] text-cream sm:text-[1.9rem]">
                “Kami percaya secangkir yang baik dimulai dari rasa ingin tahu,
                bukan sekadar resep.”
              </p>

              <div className="mt-5 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-caramel font-display text-sm font-bold text-white">
                    K
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold text-cream">
                      Lekoh
                    </span>
                    <span className="block text-[10px] leading-4 text-cream/50">
                      Founder & Head Barista
                    </span>
                  </span>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 8, rotate: 2 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 2 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35, duration: 0.45 }}
                  className="relative z-10 w-[188px] shrink-0 rounded-2xl border border-espresso/10 bg-paper p-3 shadow-card"
                >
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-matcha-light text-matcha">
                      <BadgeCheck className="h-4 w-4" />
                    </span>
                    <span className="text-[11px] font-bold text-espresso">
                      Local first
                    </span>
                  </div>
                  <p className="mt-2 text-[9.5px] leading-4 text-muted">
                    Biji, susu, dan pastry dipilih dari mitra lokal.
                  </p>
                </motion.div>
              </div>

              <div className="mt-9 grid grid-cols-2 gap-3 border-t border-cream/10 pt-6">
                <div>
                  <p className="font-display text-3xl font-semibold tracking-tight text-cream">
                    2.4k
                    <span className="text-caramel">+</span>
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-cream/45">
                    Cangkir / bulan
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl font-semibold tracking-tight text-cream">
                    12
                    <span className="text-caramel">+</span>
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-cream/45">
                    Biji pilihan
                  </p>
                </div>
              </div>
            </div>
          </div>

        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="order-1 lg:order-2"
        >
          <motion.p
            variants={itemVariants}
            className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-caramel"
          >
            Tentang Kami
          </motion.p>
          <motion.h2
            variants={itemVariants}
            className="mt-4 max-w-xl font-display text-[2.35rem] font-semibold leading-[1.05] tracking-[-0.045em] text-espresso sm:text-5xl"
          >
            Kedai kecil, obsesi besar pada{" "}
            <span className="italic text-caramel">rasa.</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-[15px] leading-7 text-muted"
          >
            Kopi Lekoh lahir dari satu mesin espresso, dua cangkir, dan
            keinginan sederhana: membuat kopi yang jujur dan bisa dinikmati
            siapa saja. Hari ini, kami masih memilih bahan dengan cara yang
            sama—pelan, teliti, dan dari orang-orang yang kami percaya.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 grid gap-3 sm:grid-cols-3"
          >
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-espresso/10 bg-paper/70 p-4 transition duration-300 hover:-translate-y-1 hover:border-caramel/30 hover:bg-paper hover:shadow-card"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-sand text-caramel">
                    <Icon className="h-[17px] w-[17px]" />
                  </span>
                  <h3 className="mt-3 text-[12px] font-extrabold leading-5 text-espresso">
                    {value.title}
                  </h3>
                  <p className="mt-1.5 text-[10.5px] leading-[1.55] text-muted">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#racik"
              className="group inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-3 text-sm font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-espresso-soft"
            >
              Coba racik sekarang
              <ArrowUpRight className="h-4 w-4 text-[#E7B582] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <span className="flex items-center gap-2 text-[11px] font-medium text-muted">
              <Leaf className="h-3.5 w-3.5 text-matcha" />
              Kemasan ramah lingkungan
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

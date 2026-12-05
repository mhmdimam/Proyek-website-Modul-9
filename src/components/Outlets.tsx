"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Car,
  Clock,
  Coffee,
  CreditCard,
  MapPin,
  Navigation,
  Phone,
  Store,
  TreePalm,
  Wifi,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { outlets } from "@/data/menu";
import { cn } from "@/lib/utils";
import type { OutletFacility } from "@/types";

const facilityIcons: Record<OutletFacility["icon"], LucideIcon> = {
  wifi: Wifi,
  parking: Car,
  ac: Wind,
  outdoor: TreePalm,
  cashless: CreditCard,
  coffee: Coffee,
};

export function Outlets() {
  const [activeOutletId, setActiveOutletId] = useState(outlets[0].id);
  const activeOutlet =
    outlets.find((outlet) => outlet.id === activeOutletId) ?? outlets[0];

  return (
    <section
      id="lokasi"
      className="relative scroll-mt-20 overflow-hidden bg-[#F2EAE0] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -left-28 top-10 h-72 w-72 rounded-full bg-matcha/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-caramel/10 blur-3xl"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-grain opacity-40" />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-caramel">
            Lokasi Outlet
          </p>
          <h2 className="mt-3 font-display text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.045em] text-espresso sm:text-5xl lg:text-[3.4rem]">
            Mampir, <span className="italic text-caramel">ya.</span>
          </h2>
          <p className="mt-4 max-w-xl text-[14px] leading-6 text-muted sm:text-[15px] sm:leading-7">
            Dua ruang kecil di Garut untuk menikmati kopi, menyelesaikan
            kerja, atau sekadar berhenti sejenak.
          </p>
        </div>

        <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2">
          {outlets.map((outlet) => {
            const isActive = outlet.id === activeOutletId;
            return (
              <button
                key={outlet.id}
                type="button"
                onClick={() => setActiveOutletId(outlet.id)}
                aria-pressed={isActive}
                className={cn(
                  "relative shrink-0 overflow-hidden rounded-full px-4 py-2.5 text-left text-[11px] font-extrabold transition-colors",
                  isActive ? "text-cream" : "text-muted hover:text-espresso",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="outlet-active-pill"
                    className="absolute inset-0 rounded-full bg-espresso"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : (
                  <span className="absolute inset-0 rounded-full border border-espresso/10 bg-paper" />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Store className="h-3.5 w-3.5" />
                  {outlet.name}
                  <span
                    className={cn(
                      "hidden font-semibold sm:inline",
                      isActive ? "text-cream/45" : "text-muted/60",
                    )}
                  >
                    Â· {outlet.area}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[2rem] border border-espresso/10 bg-paper p-5 shadow-card sm:p-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeOutlet.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-matcha-light px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.1em] text-matcha">
                      <span className="h-1.5 w-1.5 rounded-full bg-matcha" />
                      Buka hari ini
                    </span>
                    <h3 className="mt-3 font-display text-[1.7rem] font-semibold leading-none tracking-[-0.03em] text-espresso">
                      {activeOutlet.name}
                    </h3>
                    <p className="mt-1.5 text-[11px] font-semibold text-caramel">
                      {activeOutlet.area}  Garut
                    </p>
                  </div>
                  <a
                    href={activeOutlet.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 rounded-full border border-espresso/10 bg-cream/60 px-3 py-2 text-[10px] font-bold text-espresso transition hover:border-caramel/40 hover:text-caramel"
                  >
                    <Navigation className="h-3 w-3" />
                    Petunjuk arah
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>

                <div className="mt-6 space-y-3.5">
                  <div className="flex items-start gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand text-caramel">
                      <MapPin className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-muted/70">
                        Alamat
                      </p>
                      <p className="mt-0.5 text-[11.5px] font-semibold leading-5 text-espresso">
                        {activeOutlet.address}
                      </p>
                      <p className="text-[10px] text-muted">{activeOutlet.city}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand text-caramel">
                      <Clock className="h-3.5 w-3.5" />
                    </span>
                    <div className="grid flex-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
                      <div>
                        <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-muted/70">
                          Senin â Jumat
                        </p>
                        <p className="mt-0.5 text-[11.5px] font-semibold text-espresso">
                          {activeOutlet.weekdayHours}
                        </p>
                      </div>
                      <div>
                        <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-muted/70">
                          Sabtu â Minggu
                        </p>
                        <p className="mt-0.5 text-[11.5px] font-semibold text-espresso">
                          {activeOutlet.weekendHours}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand text-caramel">
                      <Phone className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-muted/70">
                        Telepon / WhatsApp
                      </p>
                      <a
                        href={`tel:${activeOutlet.phone.replace(/[^+\d]/g, "")}`}
                        className="mt-0.5 inline-block text-[11.5px] font-semibold text-espresso transition hover:text-caramel"
                      >
                        {activeOutlet.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-espresso/10 pt-5">
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-muted/70">
                    Fasilitas
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeOutlet.facilities.map((facility) => {
                      const Icon = facilityIcons[facility.icon];
                      return (
                        <span
                          key={facility.label}
                          className="inline-flex items-center gap-1.5 rounded-full border border-espresso/10 bg-cream/60 px-2.5 py-1.5 text-[9.5px] font-semibold text-mocha"
                        >
                          <Icon className="h-3 w-3 text-matcha" />
                          {facility.label}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-espresso/10 bg-espresso p-3 shadow-soft">
            <AnimatePresence mode="wait">
              <motion.div
                key={`map-${activeOutlet.id}`}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.01 }}
                transition={{ duration: 0.3 }}
                className="relative h-full min-h-[360px] overflow-hidden rounded-[1.5rem]"
              >
                <svg
                  viewBox="0 0 520 440"
                  preserveAspectRatio="xMidYMid slice"
                  role="img"
                  aria-label={`Peta lokasi ${activeOutlet.name} Kopi Lekoh`}
                  className="absolute inset-0 h-full w-full"
                >
                  <rect width="520" height="440" fill="#25211E" />
                  <g opacity="0.25" stroke="#FAF7F2" strokeWidth="1">
                    {Array.from({ length: 11 }).map((_, index) => (
                      <line
                        key={`v-${index}`}
                        x1={index * 52}
                        y1="0"
                        x2={index * 52}
                        y2="440"
                      />
                    ))}
                    {Array.from({ length: 9 }).map((_, index) => (
                      <line
                        key={`h-${index}`}
                        x1="0"
                        y1={index * 55}
                        x2="520"
                        y2={index * 55}
                      />
                    ))}
                  </g>
                  <g fill="#37302B" opacity="0.8">
                    <rect x="26" y="42" width="80" height="64" rx="8" />
                    <rect x="132" y="34" width="110" height="48" rx="8" />
                    <rect x="392" y="76" width="96" height="80" rx="8" />
                    <rect x="36" y="296" width="116" height="96" rx="8" />
                    <rect x="330" y="306" width="148" height="82" rx="8" />
                  </g>
                  <path
                    d="M-20 220 C74 190 124 248 208 216 C293 184 328 130 420 148 C470 158 510 142 548 128"
                    fill="none"
                    stroke="#4D443D"
                    strokeWidth="26"
                  />
                  <path
                    d="M-20 220 C74 190 124 248 208 216 C293 184 328 130 420 148 C470 158 510 142 548 128"
                    fill="none"
                    stroke="#B7A28D"
                    strokeWidth="2"
                    strokeDasharray="9 10"
                    opacity="0.55"
                  />
                  <path
                    d="M250 470 C246 380 286 306 330 236 C365 180 360 112 352 20"
                    fill="none"
                    stroke="#3D3530"
                    strokeWidth="20"
                  />
                  <path
                    d="M250 470 C246 380 286 306 330 236 C365 180 360 112 352 20"
                    fill="none"
                    stroke="#B7A28D"
                    strokeWidth="1.5"
                    strokeDasharray="6 9"
                    opacity="0.45"
                  />
                  <g fill="#4D7C5B" opacity="0.3">
                    <circle cx="400" cy="318" r="45" />
                    <circle cx="74" cy="128" r="38" />
                  </g>
                  <g fill="#4D7C5B" opacity="0.56">
                    <circle cx="400" cy="318" r="9" />
                    <circle cx="74" cy="128" r="7" />
                  </g>
                  <circle
                    cx="268"
                    cy="232"
                    r="58"
                    fill="#C26D3A"
                    opacity="0.12"
                  />
                  <circle
                    cx="268"
                    cy="232"
                    r="39"
                    fill="none"
                    stroke="#E7B582"
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                    opacity="0.6"
                  />
                </svg>

                <div className="absolute left-4 top-4 rounded-xl border border-cream/10 bg-espresso/80 px-3 py-2.5 backdrop-blur">
                  <p className="text-[8px] font-extrabold uppercase tracking-[0.15em] text-cream/40">
                    Kopi Lekoh
                  </p>
                  <p className="mt-0.5 text-[11px] font-bold text-cream">
                    {activeOutlet.name} Â· {activeOutlet.area}
                  </p>
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.6, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 280,
                      damping: 20,
                      delay: 0.15,
                    }}
                    className="relative flex flex-col items-center"
                  >
                    <span className="absolute -top-3 h-14 w-14 rounded-full bg-caramel/30 blur-md" />
                    <span className="relative grid h-12 w-12 place-items-center rounded-full border-4 border-[#FAF7F2] bg-caramel text-white shadow-xl">
                      <MapPin className="h-5 w-5 fill-white/10" />
                    </span>
                    <span className="mt-2 rounded-full bg-[#FAF7F2] px-3 py-1.5 text-[9px] font-extrabold text-espresso shadow-lg">
                      {activeOutlet.area}
                    </span>
                  </motion.div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-xl border border-cream/10 bg-espresso/80 px-3 py-2.5 backdrop-blur">
                  <span className="flex items-center gap-2 text-[9px] font-semibold text-cream/60">
                    <span className="h-2 w-2 rounded-full bg-matcha" />
                    {activeOutlet.weekdayHours} WIB
                  </span>
                  <a
                    href={activeOutlet.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-[9px] font-bold text-[#E7B582] transition hover:text-cream"
                  >
                    Buka Maps
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

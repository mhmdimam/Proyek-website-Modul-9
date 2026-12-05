import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Camera,
  Clock,
  Leaf,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { outlets } from "@/data/menu";

const footerLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Racik Sendiri", href: "#racik" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Lokasi", href: "#lokasi" },
];

interface FooterProps {
  currentYear: number;
}

export function Footer({ currentYear }: FooterProps) {
  const centerOutlet = outlets[0];

  return (
    <footer className="relative overflow-hidden bg-espresso text-cream">
      <div
        aria-hidden="true"
        className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-caramel/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-28 bottom-0 h-80 w-80 rounded-full bg-matcha/10 blur-3xl"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-grain-light opacity-30" />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-8 pt-16 sm:px-8 sm:pt-20">
        <div className="flex flex-col justify-between gap-7 rounded-[2rem] border border-cream/10 bg-cream/[0.045] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#E7B582]">
              Sampai jumpa
            </p>
            <h2 className="mt-2 font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.04em] text-cream sm:text-4xl">
              Meja kamu masih kosong.
            </h2>
            <p className="mt-2.5 max-w-md text-[12px] leading-5 text-cream/55">
              Racik minumanmu dulu, lalu mampir ke outlet kami. Kami simpan
              esnya, kamu bawa ceritanya.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <a
              href="#racik"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-cream px-5 py-3 text-xs font-extrabold text-espresso transition hover:-translate-y-0.5 hover:bg-paper"
            >
              Racik minuman
              <ArrowRight className="h-3.5 w-3.5 text-caramel transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#lokasi"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/20 px-5 py-3 text-xs font-extrabold text-cream transition hover:-translate-y-0.5 hover:bg-cream/10"
            >
              Lihat lokasi
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-b border-cream/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.65fr_0.7fr_1fr]">
          <div>
            <BrandLogo light />
            <p className="mt-5 max-w-sm text-[12px] leading-5.5 text-cream/55">
              Kedai kopi & minuman artisan dari Garut. Biji pilihan, bahan
              lokal, dan racikan yang selalu bisa dibuat versimu sendiri.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Kopi Lekoh"
                className="grid h-9 w-9 place-items-center rounded-full border border-cream/15 text-cream/60 transition hover:-translate-y-0.5 hover:border-caramel/50 hover:text-cream"
              >
                <Camera className="h-4 w-4" />
              </a>
              <a
                href="mailto:hello@kopilekoh.id"
                aria-label="Email Kopi Lekoh"
                className="grid h-9 w-9 place-items-center rounded-full border border-cream/15 text-cream/60 transition hover:-translate-y-0.5 hover:border-caramel/50 hover:text-cream"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={`tel:${centerOutlet.phone.replace(/[^+\d]/g, "")}`}
                aria-label="Telepon Kopi Lekoh"
                className="grid h-9 w-9 place-items-center rounded-full border border-cream/15 text-cream/60 transition hover:-translate-y-0.5 hover:border-caramel/50 hover:text-cream"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-cream/40">
              Jelajahi
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[11.5px] font-medium text-cream/65 transition hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-cream/40">
              Jam buka
            </h3>
            <div className="mt-4 space-y-2.5 text-[11px] text-cream/65">
              <p className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E7B582]" />
                <span>
                  Senin – Jumat
                  <span className="block text-cream/40">08.00 – 22.00</span>
                </span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E7B582]" />
                <span>
                  Sabtu – Minggu
                  <span className="block text-cream/40">08.00 – 23.00</span>
                </span>
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-cream/40">
              Cabang pusat
            </h3>
            <p className="mt-4 flex items-start gap-2 text-[11px] leading-5 text-cream/65">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E7B582]" />
              <span>
                {centerOutlet.address}
                <span className="block text-cream/40">{centerOutlet.city}</span>
              </span>
            </p>
            <p className="mt-3 flex items-center gap-2 text-[11px] text-cream/65">
              <Phone className="h-3.5 w-3.5 text-[#E7B582]" />
              {centerOutlet.phone}
            </p>
            <a
              href={centerOutlet.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-bold text-[#E7B582] transition hover:text-cream"
            >
              Buka Google Maps
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <p className="text-[10px] text-cream/35">
            © {currentYear} Kopi Lekoh. Dibuat dengan kopi &
            perhatian di Garut.
          </p>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5 text-[9px] font-medium text-cream/30">
              <Leaf className="h-3 w-3 text-matcha" />
              Locally sourced
            </span>
            <a
              href="#beranda"
              className="group flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-cream/40 transition hover:text-cream"
            >
              Kembali ke atas
              <ArrowUp className="h-3 w-3 transition-transform group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

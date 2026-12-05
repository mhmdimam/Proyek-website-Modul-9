import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kopi Lekoh — Kedai Kopi & Minuman Artisan Garut",
  description:
    "Kopi Lekoh adalah kedai kopi lokal Garut yang menyajikan kopi single-origin, matcha ceremonial, dan minuman artisan yang bisa kamu racik sendiri.",
  keywords: [
    "Kopi Lekoh",
    "kedai kopi Garut",
    "artisan coffee",
    "matcha",
    "custom drink",
    "UMKM lokal",
  ],
  authors: [{ name: "Kopi Lekoh" }],
  openGraph: {
    title: "Kopi Lekoh — Racik Minumanmu, Temukan Rasamu",
    description:
      "Kopi single-origin, matcha ceremonial, dan racikan artisan dari Garut. Dibuat segar setelah kamu pesan.",
    type: "website",
    locale: "id_ID",
    siteName: "Kopi Lekoh",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kopi Lekoh — Kedai Kopi & Minuman Artisan",
    description:
      "Kopi single-origin, matcha ceremonial, dan racikan artisan dari Garut.",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${manrope.variable} ${fraunces.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-cream font-sans text-espresso antialiased">
        {children}
      </body>
    </html>
  );
}

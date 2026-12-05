import { Sparkles, Star } from "lucide-react";
import { marqueeItems } from "@/data/menu";

export function Marquee() {
  return (
    <section
      aria-label="Keunggulan dan ulasan pelanggan Kopi Lekoh"
      className="relative overflow-hidden border-y border-cream/10 bg-espresso py-4 text-cream"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-espresso to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-espresso to-transparent sm:w-28"
      />

      <div className="marquee-track flex w-max">
        {[0, 1].map((copyIndex) => (
          <div
            key={copyIndex}
            aria-hidden={copyIndex === 1}
            className="flex shrink-0 items-center"
          >
            {marqueeItems.map((item) => (
              <div
                key={`${copyIndex}-${item.id}`}
                className="flex shrink-0 items-center gap-3 px-5 sm:px-7"
              >
                {item.type === "review" ? (
                  <Star className="h-3.5 w-3.5 shrink-0 fill-[#E7B582] text-[#E7B582]" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#E7B582]" />
                )}
                <span className="whitespace-nowrap text-xs font-medium tracking-wide text-cream/85 sm:text-[13px]">
                  {item.type === "review" ? `“${item.text}”` : item.text}
                  {item.author ? (
                    <span className="ml-1.5 text-cream/45">
                      — {item.author}
                    </span>
                  ) : null}
                </span>
                <span className="ml-3 h-1 w-1 rounded-full bg-cream/25 sm:ml-5" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

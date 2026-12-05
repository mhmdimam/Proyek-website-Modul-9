import { Bean } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  light?: boolean;
  className?: string;
}

export function BrandLogo({ light = false, className }: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "grid h-10 w-10 place-items-center rounded-full border shadow-sm transition-colors",
          light
            ? "border-cream/20 bg-cream/10 text-cream"
            : "border-espresso/10 bg-espresso text-cream",
        )}
      >
        <Bean className="h-[19px] w-[19px] -rotate-12" strokeWidth={2.1} />
      </span>
      <span
        className={cn(
          "font-display text-[1.35rem] font-semibold leading-none tracking-[-0.035em]",
          light ? "text-cream" : "text-espresso",
        )}
      >
        Kopi <span className="text-caramel">Lekoh</span>
      </span>
    </span>
  );
}

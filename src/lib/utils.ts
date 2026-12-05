export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export function formatRupiah(value: number): string {
  return `Rp${new Intl.NumberFormat("id-ID").format(value)}`;
}

export function calculatePrice(
  basePrice: number,
  sizePrice: number,
  milkPrice: number,
  toppingPrices: number[],
): number {
  return (
    basePrice +
    sizePrice +
    milkPrice +
    toppingPrices.reduce((total, price) => total + price, 0)
  );
}

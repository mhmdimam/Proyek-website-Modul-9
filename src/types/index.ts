export type MenuCategory = "coffee" | "non-coffee" | "pastry";

export type CategoryFilter = "all" | MenuCategory;

export type BaseDrinkId =
  | "signature-espresso"
  | "uji-matcha"
  | "belgian-chocolate"
  | "cold-brew";

export type SizeId = "regular" | "large";

export type MilkId = "fresh-milk" | "oat-milk" | "almond-milk";

export type SugarId = "sugar-free" | "half-sugar" | "full-sugar";

export type IceId = "no-ice" | "less-ice" | "normal-ice";

export type ToppingId =
  | "cheese-foam"
  | "brown-sugar-boba"
  | "caramel-drizzle"
  | "extra-shot";

export type ToppingVisual = "foam" | "boba" | "caramel" | "shot";

export interface BaseDrink {
  id: BaseDrinkId;
  name: string;
  category: Exclude<MenuCategory, "pastry">;
  price: number;
  color: string;
  colorDark: string;
  accent: string;
  description: string;
  note: string;
}

export interface SizeOption {
  id: SizeId;
  name: string;
  shortName: string;
  volume: string;
  price: number;
}

export interface MilkOption {
  id: MilkId;
  name: string;
  price: number;
  description: string;
  creamColor: string;
}

export interface SugarOption {
  id: SugarId;
  name: string;
  value: number;
  description: string;
}

export interface IceOption {
  id: IceId;
  name: string;
  cubes: number;
  description: string;
}

export interface ToppingOption {
  id: ToppingId;
  name: string;
  price: number;
  description: string;
  visual: ToppingVisual;
}

export interface ProductArtPalette {
  background: string;
  liquid: string;
  glow: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  baseId?: BaseDrinkId;
  popular?: boolean;
  tags: string[];
  art: ProductArtPalette;
}

export interface CategoryFilterOption {
  id: CategoryFilter;
  label: string;
  shortLabel: string;
}

export interface OutletFacility {
  label: string;
  icon: "wifi" | "parking" | "ac" | "outdoor" | "cashless" | "coffee";
}

export interface Outlet {
  id: string;
  name: string;
  area: string;
  address: string;
  city: string;
  weekdayHours: string;
  weekendHours: string;
  phone: string;
  mapsUrl: string;
  facilities: OutletFacility[];
}

export interface MarqueeItem {
  id: string;
  text: string;
  type: "feature" | "review";
  author?: string;
}

export interface CartCustomization {
  baseName: string;
  sizeName: string;
  milkName: string;
  sugarName: string;
  iceName: string;
  toppingNames: string[];
}

export interface CartItem {
  id: string;
  menuItemId?: string;
  name: string;
  category: MenuCategory | "custom";
  unitPrice: number;
  quantity: number;
  kind: "menu" | "custom";
  customization?: CartCustomization;
}

export interface CustomDrinkInput {
  name: string;
  unitPrice: number;
  customization: CartCustomization;
}

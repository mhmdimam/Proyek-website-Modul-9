import type {
  BaseDrink,
  CategoryFilterOption,
  IceOption,
  MarqueeItem,
  MenuItem,
  MilkOption,
  Outlet,
  SizeOption,
  SugarOption,
  ToppingOption,
} from "@/types";

export const baseDrinks: BaseDrink[] = [
  {
    id: "signature-espresso",
    name: "Signature Espresso",
    category: "coffee",
    price: 22000,
    color: "#8A4A29",
    colorDark: "#2A1510",
    accent: "#D8A16A",
    description: "Dua shot espresso dengan body tebal dan finish karamel.",
    note: "Cokelat gelap · karamel · sedikit fruity",
  },
  {
    id: "uji-matcha",
    name: "Uji Matcha",
    category: "non-coffee",
    price: 26000,
    color: "#7D9C6D",
    colorDark: "#36553A",
    accent: "#B7CE9E",
    description: "Matcha ceremonial dari Uji, diseduh lembut dan earthy.",
    note: "Umami · creamy · floral",
  },
  {
    id: "belgian-chocolate",
    name: "Belgian Chocolate",
    category: "non-coffee",
    price: 25000,
    color: "#6D3B2B",
    colorDark: "#2A1711",
    accent: "#C78A62",
    description: "Cokelat Belgia pekat dengan tekstur velvety yang nyaman.",
    note: "Dark cocoa · malt · manis lembut",
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    category: "coffee",
    price: 24000,
    color: "#93562F",
    colorDark: "#311B12",
    accent: "#D6A06C",
    description: "Diseduh dingin selama 18 jam untuk rasa bersih dan ringan.",
    note: "Gula aren · jeruk · clean finish",
  },
];

export const sizes: SizeOption[] = [
  {
    id: "regular",
    name: "Regular",
    shortName: "Reg",
    volume: "350 ml",
    price: 0,
  },
  {
    id: "large",
    name: "Large",
    shortName: "L",
    volume: "500 ml",
    price: 5000,
  },
];

export const milks: MilkOption[] = [
  {
    id: "fresh-milk",
    name: "Fresh Milk",
    price: 0,
    description: "Susu sapi segar lokal",
    creamColor: "#F6EAD8",
  },
  {
    id: "oat-milk",
    name: "Oat Milk",
    price: 6000,
    description: "Lembut dan plant-based",
    creamColor: "#EAD9B9",
  },
  {
    id: "almond-milk",
    name: "Almond Milk",
    price: 7000,
    description: "Nutty dengan finish ringan",
    creamColor: "#E8D8C2",
  },
];

export const sugarLevels: SugarOption[] = [
  {
    id: "sugar-free",
    name: "0%",
    value: 0,
    description: "Tanpa pemanis tambahan",
  },
  {
    id: "half-sugar",
    name: "50%",
    value: 50,
    description: "Manis yang seimbang",
  },
  {
    id: "full-sugar",
    name: "100%",
    value: 100,
    description: "Manis penuh, klasik",
  },
];

export const iceLevels: IceOption[] = [
  {
    id: "no-ice",
    name: "No Ice",
    cubes: 0,
    description: "Tanpa es",
  },
  {
    id: "less-ice",
    name: "Less Ice",
    cubes: 3,
    description: "Sedikit lebih pekat",
  },
  {
    id: "normal-ice",
    name: "Normal Ice",
    cubes: 6,
    description: "Segar maksimal",
  },
];

export const toppings: ToppingOption[] = [
  {
    id: "cheese-foam",
    name: "Cheese Foam",
    price: 5000,
    description: "Lapisan creamy gurih di atas minuman",
    visual: "foam",
  },
  {
    id: "brown-sugar-boba",
    name: "Brown Sugar Boba",
    price: 4000,
    description: "Pearl kenyal dengan gula aren",
    visual: "boba",
  },
  {
    id: "caramel-drizzle",
    name: "Caramel Drizzle",
    price: 3000,
    description: "Saus karamel yang lumer",
    visual: "caramel",
  },
  {
    id: "extra-shot",
    name: "Extra Shot",
    price: 5000,
    description: "Satu shot espresso tambahan",
    visual: "shot",
  },
];

export const categoryFilters: CategoryFilterOption[] = [
  { id: "all", label: "Semua", shortLabel: "Semua" },
  { id: "coffee", label: "Signature Coffee", shortLabel: "Coffee" },
  { id: "non-coffee", label: "Non-Coffee", shortLabel: "Non-Coffee" },
  { id: "pastry", label: "Artisan Pastry", shortLabel: "Pastry" },
];

export const menuItems: MenuItem[] = [
  {
    id: "lekoh-espresso",
    name: "Lekoh Espresso",
    description:
      "Double shot espresso dengan crema tebal, gula aren, dan sentuhan sea salt.",
    price: 22000,
    category: "coffee",
    baseId: "signature-espresso",
    popular: true,
    tags: ["Best seller", "Double shot"],
    art: {
      background: "#EADBCB",
      liquid: "#6F3A1F",
      glow: "#C26D3A",
    },
  },
  {
    id: "caramel-cloud-latte",
    name: "Caramel Cloud Latte",
    description:
      "Espresso lembut, susu segar, dan awan cheese foam dengan karamel lumer.",
    price: 28000,
    category: "coffee",
    baseId: "signature-espresso",
    popular: true,
    tags: ["Creamy", "Favorit"],
    art: {
      background: "#F0D7BA",
      liquid: "#A9632C",
      glow: "#E1A15D",
    },
  },
  {
    id: "butterscotch-cold-brew",
    name: "Butterscotch Cold Brew",
    description:
      "Cold brew 18 jam dengan butterscotch, disajikan dingin dan clean.",
    price: 27000,
    category: "coffee",
    baseId: "cold-brew",
    tags: ["Slow steeped", "Refreshing"],
    art: {
      background: "#DCC9B2",
      liquid: "#5A2E18",
      glow: "#C98A4B",
    },
  },
  {
    id: "pandan-espresso-tonic",
    name: "Pandan Espresso Tonic",
    description:
      "Espresso cerah, soda tonik, dan sirup pandan harum untuk siang yang panas.",
    price: 29000,
    category: "coffee",
    baseId: "signature-espresso",
    tags: ["Bright", "Local twist"],
    art: {
      background: "#DCE7D3",
      liquid: "#7B8B4E",
      glow: "#4D7C5B",
    },
  },
  {
    id: "uji-matcha",
    name: "Uji Matcha",
    description:
      "Matcha ceremonial Uji dengan susu segar, earthy dan tidak terlalu manis.",
    price: 26000,
    category: "non-coffee",
    baseId: "uji-matcha",
    popular: true,
    tags: ["Ceremonial", "Umami"],
    art: {
      background: "#DCE7D3",
      liquid: "#6E9466",
      glow: "#4D7C5B",
    },
  },
  {
    id: "belgian-chocolate",
    name: "Belgian Chocolate",
    description:
      "Dark chocolate Belgia yang pekat, lembut, dan menghangatkan.",
    price: 25000,
    category: "non-coffee",
    baseId: "belgian-chocolate",
    tags: ["Rich", "Comfort"],
    art: {
      background: "#E4D3C7",
      liquid: "#4B251A",
      glow: "#8B4A2D",
    },
  },
  {
    id: "strawberry-matcha",
    name: "Strawberry Matcha",
    description:
      "Lapisan stroberi segar, matcha creamy, dan sedikit gula bunga.",
    price: 29000,
    category: "non-coffee",
    baseId: "uji-matcha",
    popular: true,
    tags: ["Fruity", "Signature"],
    art: {
      background: "#F3DAD8",
      liquid: "#B85B5C",
      glow: "#4D7C5B",
    },
  },
  {
    id: "butter-croissant",
    name: "Butter Croissant",
    description:
      "Laminasi 27 lapis dengan butter Prancis, dipanggang setiap pagi.",
    price: 22000,
    category: "pastry",
    popular: true,
    tags: ["Freshly baked", "Buttery"],
    art: {
      background: "#F1E2CA",
      liquid: "#C8873B",
      glow: "#C26D3A",
    },
  },
  {
    id: "pain-au-chocolat",
    name: "Pain au Chocolat",
    description:
      "Pastry renyah dengan isian dark chocolate Belgia yang lumer.",
    price: 25000,
    category: "pastry",
    tags: ["Flaky", "Dark chocolate"],
    art: {
      background: "#EAD8BE",
      liquid: "#70402C",
      glow: "#C26D3A",
    },
  },
  {
    id: "cinnamon-roll",
    name: "Cinnamon Roll",
    description:
      "Roti gulung kayu manis dengan cream cheese glaze dan aroma hangat.",
    price: 24000,
    category: "pastry",
    tags: ["Warm spice", "Soft"],
    art: {
      background: "#F0DFC9",
      liquid: "#A76A36",
      glow: "#D7A25F",
    },
  },
  {
    id: "matcha-basque",
    name: "Matcha Basque",
    description:
      "Basque cheesecake bertekstur creamy dengan matcha Uji yang earthy.",
    price: 32000,
    category: "pastry",
    popular: true,
    tags: ["Limited", "Creamy"],
    art: {
      background: "#DDE6D2",
      liquid: "#668356",
      glow: "#4D7C5B",
    },
  },
];

export const outlets: Outlet[] = [
  {
    id: "pusat",
    name: "Cabang Pusat",
    area: "Kota Kulon",
    address: "Jl. Ahmad Yani No. 24, Kota Kulon",
    city: "Garut, Jawa Barat",
    weekdayHours: "08.00 – 22.00",
    weekendHours: "08.00 – 23.00",
    phone: "+62 812-3456-7890",
    mapsUrl: "https://maps.google.com/?q=Jl.+Ahmad+Yani+No.24+Garut",
    facilities: [
      { label: "WiFi cepat", icon: "wifi" },
      { label: "Parkir motor", icon: "parking" },
      { label: "Area ber-AC", icon: "ac" },
      { label: "Taman belakang", icon: "outdoor" },
      { label: "Cashless", icon: "cashless" },
      { label: "Coffee bar", icon: "coffee" },
    ],
  },
  {
    id: "kampus",
    name: "Cabang Kampus",
    area: "Tarogong",
    address: "Jl. Otto Iskandardinata No. 112, Tarogong Kidul",
    city: "Garut, Jawa Barat",
    weekdayHours: "09.00 – 23.00",
    weekendHours: "10.00 – 23.00",
    phone: "+62 812-9876-5432",
    mapsUrl: "https://maps.google.com/?q=Jl.+Otto+Iskandardinata+No.112+Garut",
    facilities: [
      { label: "WiFi cepat", icon: "wifi" },
      { label: "Parkir motor", icon: "parking" },
      { label: "Area ber-AC", icon: "ac" },
      { label: "Outdoor seating", icon: "outdoor" },
      { label: "Cashless", icon: "cashless" },
      { label: "Coffee bar", icon: "coffee" },
    ],
  },
];

export const marqueeItems: MarqueeItem[] = [
  {
    id: "single-origin",
    text: "Biji single-origin Nusantara",
    type: "feature",
  },
  {
    id: "fresh-milk",
    text: "Fresh milk & plant-based pilihan",
    type: "feature",
  },
  {
    id: "custom",
    text: "Racik sendiri, tanpa batas",
    type: "feature",
  },
  {
    id: "roastery",
    text: "Di-roast lokal di Garut",
    type: "feature",
  },
  {
    id: "review-nadia",
    text: "Matcha-nya lembut banget, nggak bikin enek!",
    type: "review",
    author: "Nadia",
  },
  {
    id: "review-arya",
    text: "Boba-nya kenyal dan manisnya pas. Repeat order terus.",
    type: "review",
    author: "Arya",
  },
  {
    id: "review-sinta",
    text: "Tempatnya hangat, kopinya konsisten, pelayanannya ramah.",
    type: "review",
    author: "Sinta",
  },
  {
    id: "local",
    text: "Dibuat segar setelah kamu pesan",
    type: "feature",
  },
];

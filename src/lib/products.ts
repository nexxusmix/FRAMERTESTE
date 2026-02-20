import type { GlassesProduct, TryonConfig } from "@/types/tryon";

export const DEFAULT_TRYON_CONFIG: TryonConfig = {
  scaleFactor: 1.65,
  offsetX: 0,
  offsetY: 0.13,
  tiltCorrection: 0,
  frameColor: "#1a1a1a",
  frameStyle: "square",
};

/**
 * Initial product catalog — mock data matching the 3 Souli products.
 * When Supabase is configured, these are synced to the products_tryon table
 * and fetched dynamically; the app falls back to this list if the DB is unavailable.
 */
export const GLASSES_PRODUCTS: GlassesProduct[] = [
  {
    id: "1",
    slug: "culos-de-sol-lindsay",
    name: "Óculos de Sol Lindsay",
    sku: "S523",
    price: "R$ 189,00",
    productUrl: "https://www.souli.com.br/culos-de-sol-lindsay",
    thumbnailUrl:
      "https://cdn.awsli.com.br/600x1000/2672/2672858/produto/398684711/04a61fa76c65892d22a7d6b03412fe60-35xophm9p2.jpeg",
    tryonConfig: {
      scaleFactor: 1.65,
      offsetX: 0,
      offsetY: 0.12,
      tiltCorrection: 0,
      frameColor: "#2c1a0e",
      frameStyle: "square",
    },
    isActive: true,
  },
  {
    id: "2",
    slug: "oculos-de-sol-xpeed",
    name: "Óculos de Sol Xpeed",
    sku: "S428",
    price: "R$ 199,00",
    productUrl:
      "https://www.souli.com.br/oculos-de-sol-xpeed-2026-01-13-07-36-29",
    thumbnailUrl:
      "https://cdn.awsli.com.br/600x1000/2672/2672858/produto/390280316/be0a1cfbebb7e0b98606929b204c42a7-ww1gflu9tk.jpeg",
    tryonConfig: {
      scaleFactor: 1.8,
      offsetX: 0,
      offsetY: 0.08,
      tiltCorrection: 0,
      frameColor: "#111111",
      frameStyle: "sport",
    },
    isActive: true,
  },
  {
    id: "3",
    slug: "culos-de-sol-annie",
    name: "Óculos de Sol Annie",
    sku: "S519",
    price: "R$ 175,00",
    productUrl: "https://www.souli.com.br/culos-de-sol-annie",
    thumbnailUrl:
      "https://cdn.awsli.com.br/600x1000/2672/2672858/produto/398681924/d55f9d9196bfd191539e300e3eaa95b2-mssbfzffim.jpeg",
    tryonConfig: {
      scaleFactor: 1.55,
      offsetX: 0,
      offsetY: 0.14,
      tiltCorrection: 0,
      frameColor: "#4a3020",
      frameStyle: "round",
    },
    isActive: true,
  },
];

import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { GLASSES_PRODUCTS } from "@/lib/products";
import type { ProductTryonRow } from "@/lib/supabase";
import type { GlassesProduct, TryonConfig } from "@/types/tryon";

// GET /api/products
// Returns active products from Supabase, or falls back to mock data.
export async function GET() {
  if (!supabase) {
    // Supabase not configured — return static mock data
    return NextResponse.json({ products: GLASSES_PRODUCTS, source: "mock" });
  }

  const { data, error } = await supabase
    .from("products_tryon")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("[GET /api/products] Supabase error:", error);
    return NextResponse.json({ products: GLASSES_PRODUCTS, source: "mock" });
  }

  const products: GlassesProduct[] = (data as ProductTryonRow[]).map(rowToProduct);
  return NextResponse.json({ products, source: "supabase" });
}

// ─── Helpers ──────────────────────────────────────────────────────────────

function rowToProduct(row: ProductTryonRow): GlassesProduct {
  const fallbackConfig = GLASSES_PRODUCTS.find(
    (p) => p.slug === row.slug
  )?.tryonConfig;

  const tryonConfig: TryonConfig = {
    scaleFactor: 1.65,
    offsetX: 0,
    offsetY: 0.13,
    tiltCorrection: 0,
    frameColor: "#1a1a1a",
    frameStyle: "square",
    ...fallbackConfig,
    ...(row.tryon_config as Partial<TryonConfig>),
  };

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    sku: row.sku ?? "",
    price: row.price ?? "",
    productUrl: row.product_url,
    thumbnailUrl: row.thumbnail_url ?? "",
    tryonAssetUrl: row.tryon_asset_url ?? undefined,
    tryonConfig,
    isActive: row.is_active,
  };
}

import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { GLASSES_PRODUCTS } from "@/lib/products";

/**
 * POST /api/products/sync
 * Upserts the 3 Souli products into the Supabase products_tryon table.
 * In production this should be protected by a secret header / admin session.
 * For the MVP we keep it simple — call it from the admin panel only.
 */
export async function POST() {
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY." },
      { status: 503 }
    );
  }

  const rows = GLASSES_PRODUCTS.map((p) => ({
    slug: p.slug,
    name: p.name,
    sku: p.sku,
    price: p.price,
    product_url: p.productUrl,
    thumbnail_url: p.thumbnailUrl,
    tryon_asset_url: p.tryonAssetUrl ?? null,
    tryon_config: p.tryonConfig,
    is_active: p.isActive,
    updated_at: new Date().toISOString(),
  }));

  const { data, error } = await supabase
    .from("products_tryon")
    .upsert(rows, { onConflict: "slug" })
    .select();

  if (error) {
    console.error("[POST /api/products/sync] Supabase error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ synced: data?.length ?? 0, rows: data });
}

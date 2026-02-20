import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import type { TryonConfig } from "@/types/tryon";

/**
 * PATCH /api/products/import
 * Updates the tryon_config and/or tryon_asset_url for a single product.
 * Body: { slug: string; tryonConfig?: Partial<TryonConfig>; tryonAssetUrl?: string }
 */
export async function PATCH(req: NextRequest) {
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  let body: {
    slug?: string;
    tryonConfig?: Partial<TryonConfig>;
    tryonAssetUrl?: string;
    isActive?: boolean;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body.slug) {
    return NextResponse.json({ error: "slug is required" }, { status: 400 });
  }

  const updates: Record<string, unknown> = { updated_at: new Date().toISOString() };

  if (body.tryonConfig !== undefined) {
    // Merge with existing config to allow partial updates
    const { data: existing } = await supabase
      .from("products_tryon")
      .select("tryon_config")
      .eq("slug", body.slug)
      .single();

    updates.tryon_config = {
      ...(existing?.tryon_config as Record<string, unknown> ?? {}),
      ...body.tryonConfig,
    };
  }

  if (body.tryonAssetUrl !== undefined) {
    updates.tryon_asset_url = body.tryonAssetUrl;
  }

  if (body.isActive !== undefined) {
    updates.is_active = body.isActive;
  }

  const { data, error } = await supabase
    .from("products_tryon")
    .update(updates)
    .eq("slug", body.slug)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ updated: data });
}

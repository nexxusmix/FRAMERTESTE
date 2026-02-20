import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * Returns a Supabase client when env vars are set, or null otherwise.
 * The app degrades gracefully to mock data when Supabase is not configured.
 */
export function getSupabaseClient() {
  if (!supabaseUrl || !supabaseAnonKey) return null;
  return createClient(supabaseUrl, supabaseAnonKey);
}

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// ─── Database row types ────────────────────────────────────────────────────
export interface ProductTryonRow {
  id: string;
  slug: string;
  name: string;
  sku: string | null;
  price: string | null;
  product_url: string;
  thumbnail_url: string | null;
  tryon_asset_url: string | null;
  /** JSON object matching TryonConfig */
  tryon_config: Record<string, unknown>;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

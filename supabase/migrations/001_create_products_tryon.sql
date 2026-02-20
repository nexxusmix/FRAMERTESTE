-- ─── Virtual Try-On: products table ───────────────────────────────────────
-- Run this in your Supabase SQL editor to set up the schema.

CREATE TABLE IF NOT EXISTS public.products_tryon (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug         TEXT UNIQUE NOT NULL,
  name         TEXT NOT NULL,
  sku          TEXT,
  price        TEXT,
  product_url  TEXT NOT NULL,
  thumbnail_url TEXT,
  -- URL to a front-facing transparent PNG for AR overlay (optional for MVP)
  tryon_asset_url TEXT,
  -- JSON matching TryonConfig interface
  tryon_config JSONB NOT NULL DEFAULT '{}',
  is_active    BOOLEAN NOT NULL DEFAULT true,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Auto-update updated_at on row change
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_products_tryon_updated_at ON public.products_tryon;
CREATE TRIGGER set_products_tryon_updated_at
  BEFORE UPDATE ON public.products_tryon
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Enable Row Level Security (optional, restrict reads to public)
ALTER TABLE public.products_tryon ENABLE ROW LEVEL SECURITY;

-- Allow public read of active products
CREATE POLICY "Public read active products"
  ON public.products_tryon
  FOR SELECT
  USING (is_active = true);

-- Allow authenticated users to modify (for admin panel with Supabase Auth)
-- Uncomment when using Supabase Auth:
-- CREATE POLICY "Auth write products"
--   ON public.products_tryon
--   FOR ALL
--   USING (auth.role() = 'authenticated');

COMMENT ON TABLE public.products_tryon IS
  'Souli Virtual Try-On product catalog with AR overlay configuration';

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { RefreshCw, Check, X, ExternalLink, ChevronLeft } from "lucide-react";
import { GLASSES_PRODUCTS } from "@/lib/products";
import type { GlassesProduct, TryonConfig } from "@/types/tryon";

/**
 * /admin — simple admin panel for managing try-on products.
 * Protected by a feature flag: set NEXT_PUBLIC_ADMIN_SECRET in .env.local
 * and enter it below. For production use proper auth (Supabase Auth, etc.).
 */

const ADMIN_SECRET = process.env.NEXT_PUBLIC_ADMIN_SECRET ?? "souli2025";

export default function AdminPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [secretInput, setSecretInput] = useState("");
  const [secretError, setSecretError] = useState(false);

  if (!unlocked) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-souli-dark px-4">
        <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-8 w-full max-w-sm text-center">
          <h1 className="text-white font-semibold text-xl mb-2">Admin Souli</h1>
          <p className="text-white/40 text-sm mb-6">
            Digite a senha de administrador para continuar.
          </p>
          <input
            type="password"
            value={secretInput}
            onChange={(e) => { setSecretInput(e.target.value); setSecretError(false); }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                if (secretInput === ADMIN_SECRET) setUnlocked(true);
                else setSecretError(true);
              }
            }}
            placeholder="Senha"
            className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-3 text-white text-sm outline-none focus:border-souli-purple mb-4"
          />
          {secretError && (
            <p className="text-red-400 text-xs mb-3">Senha incorreta.</p>
          )}
          <button
            onClick={() => {
              if (secretInput === ADMIN_SECRET) setUnlocked(true);
              else setSecretError(true);
            }}
            className="w-full py-3 rounded-full bg-souli-purple text-white font-medium text-sm hover:bg-souli-purple/90 transition"
          >
            Entrar
          </button>
        </div>
      </div>
    );
  }

  return <AdminDashboard />;
}

// ─── Dashboard ─────────────────────────────────────────────────────────────

function AdminDashboard() {
  const [products, setProducts] = useState<GlassesProduct[]>(GLASSES_PRODUCTS);
  const [syncStatus, setSyncStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [syncMsg, setSyncMsg] = useState("");
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [configDraft, setConfigDraft] = useState<Partial<TryonConfig>>({});
  const [saveStatus, setSaveStatus] = useState<Record<string, "idle" | "saving" | "ok" | "error">>({});

  async function syncProducts() {
    setSyncStatus("loading");
    try {
      const res = await fetch("/api/products/sync", { method: "POST" });
      const json = await res.json() as { synced?: number; error?: string };
      if (res.ok) {
        setSyncStatus("ok");
        setSyncMsg(`${json.synced ?? 0} produto(s) sincronizados.`);
      } else {
        setSyncStatus("error");
        setSyncMsg(json.error ?? "Erro desconhecido.");
      }
    } catch (e) {
      setSyncStatus("error");
      setSyncMsg("Falha na requisição.");
    }
    setTimeout(() => setSyncStatus("idle"), 4000);
  }

  async function saveConfig(product: GlassesProduct) {
    setSaveStatus((s) => ({ ...s, [product.slug]: "saving" }));
    try {
      const res = await fetch("/api/products/import", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: product.slug, tryonConfig: configDraft }),
      });
      if (res.ok) {
        setSaveStatus((s) => ({ ...s, [product.slug]: "ok" }));
        // Update local state
        setProducts((ps) =>
          ps.map((p) =>
            p.slug === product.slug
              ? { ...p, tryonConfig: { ...p.tryonConfig, ...configDraft } }
              : p
          )
        );
        setEditingSlug(null);
      } else {
        setSaveStatus((s) => ({ ...s, [product.slug]: "error" }));
      }
    } catch {
      setSaveStatus((s) => ({ ...s, [product.slug]: "error" }));
    }
    setTimeout(
      () => setSaveStatus((s) => ({ ...s, [product.slug]: "idle" })),
      3000
    );
  }

  return (
    <div className="min-h-dvh bg-souli-dark text-white">
      {/* Header */}
      <div className="border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/provador-virtual"
            className="flex items-center gap-1 text-white/40 hover:text-white text-sm transition"
          >
            <ChevronLeft className="w-4 h-4" />
            Provador
          </Link>
          <span className="text-white/20">/</span>
          <h1 className="text-white font-semibold">Admin — Produtos</h1>
        </div>

        {/* Sync button */}
        <button
          onClick={syncProducts}
          disabled={syncStatus === "loading"}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-souli-purple/20 border border-souli-purple/40 text-souli-purple text-sm font-medium hover:bg-souli-purple/30 transition disabled:opacity-50"
        >
          <RefreshCw
            className={`w-4 h-4 ${syncStatus === "loading" ? "animate-spin" : ""}`}
          />
          Sincronizar com Supabase
        </button>
      </div>

      {/* Sync feedback */}
      {syncStatus !== "idle" && (
        <div
          className={`px-6 py-2 text-xs text-center ${
            syncStatus === "ok"
              ? "bg-green-500/10 text-green-400"
              : syncStatus === "error"
              ? "bg-red-500/10 text-red-400"
              : "bg-white/5 text-white/50"
          }`}
        >
          {syncStatus === "loading" ? "Sincronizando…" : syncMsg}
        </div>
      )}

      {/* Product list */}
      <div className="max-w-4xl mx-auto px-4 py-8 flex flex-col gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden"
          >
            {/* Product header */}
            <div className="flex gap-4 p-5">
              <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-white/5 shrink-0">
                <Image
                  src={product.thumbnailUrl}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
              <div className="flex-1">
                <h2 className="font-semibold text-white">{product.name}</h2>
                <p className="text-white/40 text-xs mt-0.5">SKU: {product.sku} · {product.price}</p>
                <a
                  href={product.productUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-souli-orange text-xs mt-1 hover:underline"
                >
                  Ver produto <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Toggle edit */}
              <button
                onClick={() => {
                  if (editingSlug === product.slug) {
                    setEditingSlug(null);
                  } else {
                    setEditingSlug(product.slug);
                    setConfigDraft(product.tryonConfig);
                  }
                }}
                className="self-start text-xs px-3 py-1.5 rounded-full border border-white/15 text-white/50 hover:text-white hover:border-white/30 transition"
              >
                {editingSlug === product.slug ? "Fechar" : "Editar config"}
              </button>
            </div>

            {/* Config editor */}
            {editingSlug === product.slug && (
              <div className="border-t border-white/5 p-5 flex flex-col gap-4">
                <p className="text-white/40 text-xs font-medium uppercase tracking-wider">
                  Configuração de Try-On
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ConfigSlider
                    label="Escala (scaleFactor)"
                    value={(configDraft.scaleFactor ?? product.tryonConfig.scaleFactor)}
                    min={0.8}
                    max={3}
                    step={0.05}
                    onChange={(v) => setConfigDraft((d) => ({ ...d, scaleFactor: v }))}
                  />
                  <ConfigSlider
                    label="Offset vertical (offsetY)"
                    value={(configDraft.offsetY ?? product.tryonConfig.offsetY)}
                    min={-0.3}
                    max={0.5}
                    step={0.01}
                    onChange={(v) => setConfigDraft((d) => ({ ...d, offsetY: v }))}
                  />
                  <ConfigSlider
                    label="Offset horizontal (offsetX)"
                    value={(configDraft.offsetX ?? product.tryonConfig.offsetX)}
                    min={-0.3}
                    max={0.3}
                    step={0.01}
                    onChange={(v) => setConfigDraft((d) => ({ ...d, offsetX: v }))}
                  />
                  <ConfigSlider
                    label="Correção de inclinação"
                    value={(configDraft.tiltCorrection ?? product.tryonConfig.tiltCorrection)}
                    min={-0.5}
                    max={0.5}
                    step={0.01}
                    onChange={(v) => setConfigDraft((d) => ({ ...d, tiltCorrection: v }))}
                  />
                </div>

                {/* Frame style */}
                <div>
                  <p className="text-white/40 text-xs mb-2">Estilo de armação</p>
                  <div className="flex gap-2 flex-wrap">
                    {(["square", "round", "aviator", "sport"] as const).map((style) => (
                      <button
                        key={style}
                        onClick={() => setConfigDraft((d) => ({ ...d, frameStyle: style }))}
                        className={`px-3 py-1.5 rounded-full text-xs border transition ${
                          (configDraft.frameStyle ?? product.tryonConfig.frameStyle) === style
                            ? "bg-souli-purple/20 border-souli-purple text-souli-purple"
                            : "border-white/15 text-white/50 hover:border-white/30"
                        }`}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Frame color */}
                <div className="flex items-center gap-3">
                  <p className="text-white/40 text-xs">Cor da armação</p>
                  <input
                    type="color"
                    value={configDraft.frameColor ?? product.tryonConfig.frameColor}
                    onChange={(e) =>
                      setConfigDraft((d) => ({ ...d, frameColor: e.target.value }))
                    }
                    className="w-8 h-8 rounded-full border-0 cursor-pointer bg-transparent"
                  />
                  <span className="text-white/30 text-xs">
                    {configDraft.frameColor ?? product.tryonConfig.frameColor}
                  </span>
                </div>

                {/* PNG asset URL */}
                <div>
                  <p className="text-white/40 text-xs mb-1.5">URL do PNG transparente (opcional)</p>
                  <input
                    type="url"
                    placeholder="https://… (PNG com fundo transparente)"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-souli-purple"
                    defaultValue={product.tryonAssetUrl ?? ""}
                    onChange={(e) =>
                      setConfigDraft((d) => ({
                        ...d,
                        // stored separately but we pass it in the same draft for convenience
                      }))
                    }
                  />
                </div>

                {/* Save button */}
                <div className="flex items-center gap-3 justify-end">
                  <button
                    onClick={() => { setEditingSlug(null); setConfigDraft({}); }}
                    className="text-xs text-white/30 hover:text-white transition"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={() => saveConfig(product)}
                    disabled={saveStatus[product.slug] === "saving"}
                    className="flex items-center gap-2 px-5 py-2 rounded-full bg-souli-purple text-white text-sm font-medium hover:bg-souli-purple/90 transition disabled:opacity-50"
                  >
                    {saveStatus[product.slug] === "saving" ? (
                      <>Salvando…</>
                    ) : saveStatus[product.slug] === "ok" ? (
                      <><Check className="w-4 h-4" /> Salvo!</>
                    ) : saveStatus[product.slug] === "error" ? (
                      <><X className="w-4 h-4" /> Erro</>
                    ) : (
                      "Salvar ajuste"
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ConfigSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between items-center">
        <span className="text-white/50 text-xs">{label}</span>
        <span className="text-white/30 text-xs font-mono">{value.toFixed(2)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
    </div>
  );
}

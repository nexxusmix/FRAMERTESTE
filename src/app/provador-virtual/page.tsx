import { Suspense } from "react";
import type { Metadata } from "next";
import { Loader2 } from "lucide-react";
import { Header } from "@/components/ui/Header";
import { ProvadorClient } from "@/components/tryon/ProvadorClient";

export const metadata: Metadata = {
  title: "Provador Virtual de Óculos | Souli",
  description:
    "Experimente óculos em realidade aumentada usando sua câmera. Lindsay, Xpeed, Annie e muito mais.",
};

export default function ProvadorVirtualPage() {
  return (
    <div className="flex flex-col h-dvh bg-black overflow-hidden">
      <Header />
      <main className="flex-1 overflow-hidden">
        <Suspense fallback={<LoadingScreen />}>
          <ProvadorClient />
        </Suspense>
      </main>
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-white/60">
      <Loader2
        className="w-8 h-8 animate-spin"
        style={{ color: "#7f4ac5" }}
      />
      <p className="text-sm">Carregando provador virtual…</p>
    </div>
  );
}

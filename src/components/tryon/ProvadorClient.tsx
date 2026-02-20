"use client";
/**
 * ProvadorClient
 * ---------------
 * Client-side wrapper that dynamically imports ARCamera with ssr:false.
 * next/dynamic with ssr:false must live in a Client Component; the page
 * itself can remain a Server Component for metadata export.
 */

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

const ARCamera = dynamic(
  () => import("./ARCamera").then((m) => ({ default: m.ARCamera })),
  {
    ssr: false,
    loading: () => <LoadingScreen />,
  }
);

export function ProvadorClient() {
  return <ARCamera />;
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

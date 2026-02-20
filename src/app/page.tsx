import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="relative min-h-dvh flex flex-col items-center justify-center bg-souli-dark px-6 text-center overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full bg-[#7f4ac5]/10 blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full bg-[#ff943f]/5 blur-3xl" />
      </div>

      {/* Brand tag */}
      <p className="text-[#ff943f] text-xs font-semibold tracking-widest uppercase mb-4">
        Souli Óculos de Sol
      </p>

      <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-5">
        Experimente sem sair<br />
        <span style={{ color: "#7f4ac5" }}>de casa</span>
      </h1>

      <p className="text-white/50 text-base md:text-lg max-w-md mb-10 leading-relaxed">
        Nosso provador virtual usa realidade aumentada para encaixar os óculos
        perfeitos no seu rosto — em tempo real, direto pela sua câmera.
      </p>

      {/* CTA button */}
      <Link
        href="/provador-virtual"
        className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold text-base transition-opacity hover:opacity-90"
        style={{ backgroundColor: "#7f4ac5", boxShadow: "0 8px 30px rgba(127,74,197,0.3)" }}
      >
        Abrir provador virtual
        <ArrowRight className="w-4 h-4" />
      </Link>

      {/* Privacy */}
      <p className="mt-8 text-white/20 text-xs max-w-xs leading-relaxed">
        Câmera usada apenas localmente. Nenhum vídeo é gravado ou enviado.
      </p>

      {/* Features row */}
      <div className="mt-16 flex flex-wrap justify-center gap-6 text-sm text-white/40">
        {[
          "Detecção facial em tempo real",
          "Troca de modelos instantânea",
          "Foto para download",
          "Funciona no celular",
        ].map((f) => (
          <span key={f} className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7f4ac5]" />
            {f}
          </span>
        ))}
      </div>
    </div>
  );
}

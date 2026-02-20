"use client";

import Link from "next/link";
import Image from "next/image";

export function Header() {
  return (
    <header className="shrink-0 h-14 flex items-center justify-between px-4 md:px-6 bg-black/90 backdrop-blur-md border-b border-white/5 z-20">
      {/* Logo */}
      <Link href="https://www.souli.com.br" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
        {/* SVG wordmark — approximated from brand palette */}
        <SouliLogo />
      </Link>

      {/* Tagline */}
      <p className="hidden md:block text-white/40 text-xs tracking-widest uppercase">
        Provador Virtual
      </p>

      {/* Back to store */}
      <Link
        href="https://www.souli.com.br"
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-white/50 border border-white/10 px-3 py-1.5 rounded-full hover:bg-white/5 hover:text-white transition"
      >
        Ver loja
      </Link>
    </header>
  );
}

/** Souli wordmark rendered as inline SVG (purple + orange accent) */
function SouliLogo() {
  return (
    <svg
      width="80"
      height="28"
      viewBox="0 0 80 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Souli"
    >
      <text
        x="0"
        y="21"
        fontFamily="'Libre Franklin', system-ui, sans-serif"
        fontWeight="700"
        fontSize="22"
        letterSpacing="-0.5"
        fill="#ffffff"
      >
        Souli
      </text>
      {/* Orange dot accent */}
      <circle cx="74" cy="6" r="4" fill="#ff943f" />
    </svg>
  );
}

/** Alternate: uses the real CDN logo if available */
export function SouliLogoImg({ className }: { className?: string }) {
  return (
    <Image
      src="https://cdn.awsli.com.br/400x300/2672/2672858/arquivos/logo/600x600-souli---2---editado.png"
      alt="Souli Óculos de Sol"
      width={100}
      height={35}
      className={className}
      unoptimized
    />
  );
}

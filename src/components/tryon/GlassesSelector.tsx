"use client";

import Image from "next/image";
import type { GlassesProduct } from "@/types/tryon";
import { ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

interface GlassesSelectorProps {
  products: GlassesProduct[];
  selected: GlassesProduct | null;
  onSelect: (product: GlassesProduct) => void;
}

export function GlassesSelector({
  products,
  selected,
  onSelect,
}: GlassesSelectorProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scrollBy(dir: -1 | 1) {
    scrollRef.current?.scrollBy({ left: dir * 200, behavior: "smooth" });
  }

  return (
    <div className="relative w-full">
      {/* Scroll arrows — desktop only */}
      <button
        onClick={() => scrollBy(-1)}
        className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full bg-black/60 border border-white/10 text-white hover:bg-black/80 transition"
        aria-label="anterior"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        onClick={() => scrollBy(1)}
        className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full bg-black/60 border border-white/10 text-white hover:bg-black/80 transition"
        aria-label="próximo"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto px-8 pb-1 snap-x snap-mandatory scrollbar-hide"
        style={{ scrollbarWidth: "none" }}
      >
        {products.map((product) => {
          const isSelected = selected?.id === product.id;
          return (
            <div
              key={product.id}
              className={`snap-start shrink-0 flex flex-col rounded-2xl border transition-all duration-200 cursor-pointer overflow-hidden w-36 md:w-40
                ${
                  isSelected
                    ? "border-souli-purple shadow-[0_0_0_2px_theme(colors.souli.purple/50%)] bg-white/5"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/5"
                }`}
              onClick={() => onSelect(product)}
            >
              {/* Thumbnail */}
              <div className="relative h-28 bg-white/5">
                <Image
                  src={product.thumbnailUrl}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="160px"
                />
                {isSelected && (
                  <div className="absolute inset-0 bg-souli-purple/10" />
                )}
              </div>

              {/* Info */}
              <div className="p-2.5 flex flex-col gap-1 flex-1">
                <p className="text-white text-xs font-medium leading-tight line-clamp-2">
                  {product.name}
                </p>
                <p className="text-white/40 text-[10px]">SKU: {product.sku}</p>
                <p className="text-souli-orange text-xs font-semibold mt-auto">
                  {product.price}
                </p>
              </div>

              {/* Buy button */}
              <a
                href={product.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center justify-center gap-1 py-2 text-[10px] font-medium text-white bg-souli-orange/80 hover:bg-souli-orange transition-colors"
              >
                <ShoppingBag className="w-3 h-3" />
                Comprar
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}

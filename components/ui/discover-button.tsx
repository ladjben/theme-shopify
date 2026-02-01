"use client";

import { ArrowRight } from "lucide-react";

const SNEAKERS_URL = "https://cosmos-algerie.com/collections/sneakers";

export function DiscoverButton() {
  return (
    <a
      href={SNEAKERS_URL}
      className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3.5 text-base font-medium text-white shadow-lg transition-all duration-200 hover:bg-neutral-800 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-white/30 focus:ring-offset-2 focus:ring-offset-transparent"
    >
      <span>Découvrir</span>
      <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
    </a>
  );
}

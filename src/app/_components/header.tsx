"use client"


import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Header() {
  return (
    <header className="w-full h-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl h-full mx-auto px-6 flex items-center justify-between">

        <Link href="/" className="flex items-center gap-2">
          <Sparkles size={28} strokeWidth={2} className="text-black" />
          <span className="text-xl font-bold text-black">
            Linkfotos AI
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            href="/como-funciona"
            className="text-base text-gray-900 hover:text-gray-500 transition-colors"
          >
            Como funciona
          </Link>

          <Link
            href="/exemplos"
            className="text-base text-gray-900 hover:text-gray-500 transition-colors"
          >
            Exemplos
          </Link>
        </nav>

      </div>
    </header>
  );
}

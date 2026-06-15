"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { business } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] flex items-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1920&q=85"
        alt="Nail Lounge Nagelstudio Heidelberg"
        fill
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-white/20" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 lg:px-10 w-full">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="font-[family-name:var(--font-cormorant)] text-[#C9A0A8] text-xl italic mb-2">
          Beauty Studio · Heidelberg
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-[family-name:var(--font-cormorant)] text-[#1A1A1A] font-300 leading-tight mb-6"
          style={{ fontSize: "clamp(3rem, 8vw, 6.5rem)" }}
        >
          Schönheit liegt<br />
          <em className="text-[#C9A0A8] font-400">im Detail.</em>
        </motion.h1>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          className="flex items-center gap-2 mb-5">
          {[...Array(5)].map((_, i) => <span key={i} className="text-[#D4AF37] text-lg">★</span>)}
          <span className="text-[#1A1A1A]/60 text-sm font-[family-name:var(--font-inter)]">
            {business.rating} · {business.reviews} Google-Bewertungen
          </span>
        </motion.div>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          className="text-[#1A1A1A]/55 text-base sm:text-lg font-[family-name:var(--font-inter)] font-300 max-w-md mb-10 leading-relaxed">
          {business.description}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}
          className="flex flex-col sm:flex-row gap-4">
          <a href={`tel:${business.phone}`}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C9A0A8] text-white font-[family-name:var(--font-inter)] font-500 text-sm rounded-full hover:bg-[#B8909A] transition-colors shadow-lg shadow-rose-200/50">
            <Phone size={15} /> Termin buchen
          </a>
          <a href="#leistungen"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-[#C9A0A8]/40 text-[#1A1A1A] font-[family-name:var(--font-inter)] text-sm rounded-full hover:bg-[#C9A0A8]/10 transition-colors">
            Leistungen ansehen
          </a>
        </motion.div>
      </div>
    </section>
  );
}

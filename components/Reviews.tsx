"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { business } from "@/lib/data";

export default function Reviews() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="bewertungen" ref={ref} className="py-20 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-5 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-14">
          <p className="text-[#C9A0A8] text-xs font-[family-name:var(--font-inter)] tracking-[0.3em] uppercase mb-4">Kundenstimmen</p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-[#1A1A1A] font-300 text-5xl italic mb-4">Was unsere Kunden sagen</h2>
          <div className="flex items-center justify-center gap-2">
            {[...Array(5)].map((_, i) => <span key={i} className="text-[#D4AF37] text-xl">★</span>)}
            <span className="text-[#1A1A1A]/60 text-sm font-[family-name:var(--font-inter)] ml-1">{business.rating} · {business.reviews} Bewertungen</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {business.testimonials.map((t, i) => (
            <motion.div key={t.name}
              initial={{ opacity: 0, y: 25 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.12 }}
              className="bg-[#FDFAF8] border border-[#C9A0A8]/15 rounded-2xl p-6">
              <div className="flex gap-0.5 mb-4">
                {[...Array(t.stars)].map((_, j) => <span key={j} className="text-[#D4AF37]">★</span>)}
              </div>
              <p className="text-[#1A1A1A]/60 text-sm font-[family-name:var(--font-inter)] font-300 leading-relaxed mb-5 italic">„{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#C9A0A8]/20 flex items-center justify-center text-[#C9A0A8] font-[family-name:var(--font-cormorant)] font-600 text-lg">
                  {t.name[0]}
                </div>
                <span className="text-[#1A1A1A] text-sm font-[family-name:var(--font-inter)] font-500">{t.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

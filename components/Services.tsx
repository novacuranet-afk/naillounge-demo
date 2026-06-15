"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock } from "lucide-react";
import { business } from "@/lib/data";

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="leistungen" ref={ref} className="py-20 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-5 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-16">
          <p className="text-[#C9A0A8] text-xs font-[family-name:var(--font-inter)] tracking-[0.3em] uppercase mb-4">Preisliste</p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-[#1A1A1A] font-300 text-5xl sm:text-6xl italic">
            Unsere Leistungen
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {business.services.map((s, i) => (
            <motion.div key={s.name}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="bg-[#FDFAF8] border border-[#C9A0A8]/15 rounded-2xl p-6 hover:border-[#C9A0A8]/40 hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-[family-name:var(--font-cormorant)] text-[#1A1A1A] font-600 text-xl">{s.name}</h3>
                <span className="font-[family-name:var(--font-cormorant)] text-[#C9A0A8] text-xl font-600 shrink-0 ml-2">{s.price}</span>
              </div>
              <p className="text-[#1A1A1A]/50 text-sm font-[family-name:var(--font-inter)] font-300 mb-4">{s.desc}</p>
              <div className="flex items-center gap-1.5 text-[#1A1A1A]/30 text-xs font-[family-name:var(--font-inter)]">
                <Clock size={11} /> {s.duration}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.7 }} className="mt-10 text-center">
          <a href={`tel:${business.phone}`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#C9A0A8] text-white font-[family-name:var(--font-inter)] font-500 text-sm rounded-full hover:bg-[#B8909A] transition-colors">
            Termin vereinbaren — {business.phone}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

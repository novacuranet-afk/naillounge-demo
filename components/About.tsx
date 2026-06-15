"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { business } from "@/lib/data";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="ueber-uns" ref={ref} className="py-20 md:py-32 bg-[#FDF0F2]">
      <div className="max-w-6xl mx-auto px-5 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}
            className="order-2 lg:order-1">
            <p className="text-[#C9A0A8] text-xs font-[family-name:var(--font-inter)] tracking-[0.3em] uppercase mb-4">Über uns</p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-[#1A1A1A] font-300 text-4xl sm:text-5xl italic leading-tight mb-6">
              Dein Studio für<br />
              <span className="text-[#C9A0A8]">unvergessliche</span> Details
            </h2>
            <p className="text-[#1A1A1A]/55 font-[family-name:var(--font-inter)] font-300 leading-relaxed mb-8">
              Im Nail Lounge dreht sich alles um dich. Wir nehmen uns Zeit für deine Wünsche,
              arbeiten mit Premium-Produkten und schaffen eine Atmosphäre in der du dich vom ersten
              Moment an wohlfühlst. Jeder Besuch ist ein kleines Verwöhnerlebnis.
            </p>
            <div className="grid gap-4">
              {business.values.map((v, i) => (
                <motion.div key={v.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-4 bg-white border border-[#C9A0A8]/15 rounded-xl p-4">
                  <span className="text-2xl">{v.icon}</span>
                  <div>
                    <p className="font-[family-name:var(--font-cormorant)] text-[#1A1A1A] font-600 text-lg mb-0.5">{v.title}</p>
                    <p className="text-[#1A1A1A]/45 text-sm font-[family-name:var(--font-inter)] font-300">{v.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.1 }}
            className="order-1 lg:order-2 relative">
            <div className="relative h-[480px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80"
                alt="Nail Lounge Studio"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white border border-[#C9A0A8]/20 rounded-2xl p-4 shadow-lg">
              <p className="font-[family-name:var(--font-cormorant)] text-[#C9A0A8] text-3xl font-600">{business.rating}★</p>
              <p className="text-[#1A1A1A]/50 text-xs font-[family-name:var(--font-inter)]">{business.reviews} Bewertungen</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

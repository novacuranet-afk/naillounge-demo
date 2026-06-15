"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { business } from "@/lib/data";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="kontakt" ref={ref} className="py-20 md:py-32 bg-[#FDFAF8]">
      <div className="max-w-6xl mx-auto px-5 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="mb-14">
          <p className="text-[#C9A0A8] text-xs font-[family-name:var(--font-inter)] tracking-[0.3em] uppercase mb-4">Besuche uns</p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-[#1A1A1A] font-300 text-5xl italic">Kontakt & Anfahrt</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} className="space-y-4">
            <div className="bg-white border border-[#C9A0A8]/15 rounded-2xl p-6">
              <p className="text-[#C9A0A8] text-xs tracking-widest uppercase font-[family-name:var(--font-inter)] mb-4">Adresse</p>
              <address className="not-italic flex items-start gap-3">
                <MapPin size={15} className="text-[#C9A0A8] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[#1A1A1A] font-500 font-[family-name:var(--font-inter)]">{business.name}</p>
                  <p className="text-[#1A1A1A]/50 text-sm font-[family-name:var(--font-inter)] font-300">{business.address}</p>
                </div>
              </address>
              <a href="https://maps.google.com/?q=Bismarckstraße+15+69115+Heidelberg" target="_blank" rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[#C9A0A8] text-sm font-[family-name:var(--font-inter)] hover:text-[#B8909A] transition-colors">
                <ExternalLink size={12} /> Route planen
              </a>
            </div>
            <div className="bg-white border border-[#C9A0A8]/15 rounded-2xl p-6">
              <p className="text-[#C9A0A8] text-xs tracking-widest uppercase font-[family-name:var(--font-inter)] mb-4">Telefon</p>
              <a href={`tel:${business.phone}`} className="flex items-center gap-3 text-[#1A1A1A] hover:text-[#C9A0A8] transition-colors">
                <Phone size={15} className="text-[#C9A0A8]" />
                <span className="font-[family-name:var(--font-inter)] font-500 text-lg">{business.phone}</span>
              </a>
            </div>
            <div className="bg-white border border-[#C9A0A8]/15 rounded-2xl p-6">
              <p className="text-[#C9A0A8] text-xs tracking-widest uppercase font-[family-name:var(--font-inter)] mb-4 flex items-center gap-2">
                <Clock size={12} /> Öffnungszeiten
              </p>
              <table className="w-full">
                <tbody>
                  {business.hours.map((h) => (
                    <tr key={h.day} className="border-b border-[#C9A0A8]/10 last:border-0">
                      <td className="py-2.5 text-[#1A1A1A]/50 text-sm font-[family-name:var(--font-inter)]">{h.day}</td>
                      <td className="py-2.5 text-right text-[#1A1A1A] text-sm font-[family-name:var(--font-inter)] font-500">{h.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.15 }}
            className="rounded-2xl overflow-hidden min-h-[400px] shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2598.5!2d8.6853!3d49.4115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBismarckstra%C3%9Fe+15%2C+69115+Heidelberg!5e0!3m2!1sde!2sde!4v1"
              width="100%" height="100%" style={{ border: 0, minHeight: "400px" }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              title="Nail Lounge Standort"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

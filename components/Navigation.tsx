"use client";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { business } from "@/lib/data";

const links = [
  { label: "Leistungen", href: "#leistungen" },
  { label: "Über uns", href: "#ueber-uns" },
  { label: "Bewertungen", href: "#bewertungen" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur shadow-sm" : ""}`}>
      <div className="max-w-6xl mx-auto px-5 lg:px-10 h-16 flex items-center justify-between">
        <a href="#" className="font-[family-name:var(--font-cormorant)] text-[#1A1A1A] font-600 text-2xl tracking-wide italic">
          Nail <span className="text-[#C9A0A8] not-italic">Lounge</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[#1A1A1A]/60 hover:text-[#C9A0A8] text-sm font-[family-name:var(--font-inter)] transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a href={`tel:${business.phone}`} className="flex items-center gap-2 text-[#C9A0A8] text-sm font-[family-name:var(--font-inter)] hover:text-[#D4AF37] transition-colors">
            <Phone size={13} /> {business.phone}
          </a>
          <a href={`tel:${business.phone}`} className="px-5 py-2.5 bg-[#C9A0A8] text-white font-[family-name:var(--font-inter)] text-sm font-500 rounded-full hover:bg-[#B8909A] transition-colors">
            Termin buchen
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-[#1A1A1A]/70">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-[#C9A0A8]/20 overflow-hidden">
            <div className="px-5 py-6 flex flex-col gap-4">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-[#1A1A1A]/70 text-base font-[family-name:var(--font-inter)]">{l.label}</a>
              ))}
              <a href={`tel:${business.phone}`} className="mt-2 px-6 py-3 bg-[#C9A0A8] text-white font-500 text-center rounded-full font-[family-name:var(--font-inter)]">
                {business.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

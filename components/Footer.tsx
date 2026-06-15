import { Phone, MapPin, ExternalLink } from "lucide-react";
import { business } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] py-14">
      <div className="max-w-6xl mx-auto px-5 lg:px-10">
        <div className="grid sm:grid-cols-3 gap-10 pb-10 border-b border-white/5">
          <div>
            <p className="font-[family-name:var(--font-cormorant)] text-white font-600 text-2xl italic mb-1">
              Nail <span className="text-[#C9A0A8]">Lounge</span>
            </p>
            <p className="text-white/30 text-xs font-[family-name:var(--font-inter)] uppercase tracking-widest mb-4">{business.tagline}</p>
            <p className="text-white/35 text-sm font-[family-name:var(--font-inter)] font-300 leading-relaxed">{business.slogan}</p>
          </div>
          <div>
            <p className="text-white/25 text-xs uppercase tracking-widest font-[family-name:var(--font-inter)] mb-4">Kontakt</p>
            <address className="not-italic space-y-2">
              <div className="flex items-start gap-2">
                <MapPin size={13} className="text-[#C9A0A8] mt-0.5 shrink-0" />
                <p className="text-white/50 text-sm font-[family-name:var(--font-inter)] font-300">{business.address}</p>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={13} className="text-[#C9A0A8]" />
                <a href={`tel:${business.phone}`} className="text-white/50 text-sm font-[family-name:var(--font-inter)] hover:text-[#C9A0A8] transition-colors">{business.phone}</a>
              </div>
            </address>
            <a href={`https://instagram.com/${business.instagram}`} target="_blank" rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-[#C9A0A8] text-sm font-[family-name:var(--font-inter)]">
              <ExternalLink size={12} /> @{business.instagram}
            </a>
          </div>
          <div>
            <p className="text-white/25 text-xs uppercase tracking-widest font-[family-name:var(--font-inter)] mb-4">Öffnungszeiten</p>
            {business.hours.map((h) => (
              <div key={h.day} className="flex justify-between mb-1.5">
                <span className="text-white/40 text-sm font-[family-name:var(--font-inter)]">{h.day}</span>
                <span className="text-white/70 text-sm font-[family-name:var(--font-inter)]">{h.time}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-8">
          <p className="text-white/20 text-xs font-[family-name:var(--font-inter)]">© {new Date().getFullYear()} {business.name} · Heidelberg</p>
          <p className="text-white/20 text-xs font-[family-name:var(--font-inter)]">{business.rating}★ · {business.reviews} Google-Bewertungen</p>
        </div>
      </div>
    </footer>
  );
}

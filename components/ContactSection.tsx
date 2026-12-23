"use client";
import { Mail, Phone, MapPin } from "lucide-react";
import { translations } from "@/data/translations";

export function ContactSection() {
  const t = translations;

  return (
    <section id="contact" className="py-24 bg-black">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-textMain mb-4 tracking-tight">{t.contact.title}</h2>
        <p className="text-textMuted mb-12 text-lg">{t.contact.subtitle}</p>
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <div className="bg-surface p-6 rounded-xl border border-white/5 flex items-center gap-4 w-full md:w-auto">
            <Mail className="text-primary" size={24} />
            <a href={`mailto:${t.footer.email}`} className="text-textMuted hover:text-primary transition-colors">{t.footer.email}</a>
          </div>
          <div className="bg-surface p-6 rounded-xl border border-white/5 flex items-center gap-4 w-full md:w-auto">
            <Phone className="text-primary" size={24} />
            <a href={`tel:${t.footer.phone}`} className="text-textMuted hover:text-primary transition-colors" dir="ltr">{t.footer.phone}</a>
          </div>
          <div className="bg-surface p-6 rounded-xl border border-white/5 flex items-center gap-4 w-full md:w-auto">
            <MapPin className="text-primary" size={24} />
            <span className="text-textMuted">{t.footer.address}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
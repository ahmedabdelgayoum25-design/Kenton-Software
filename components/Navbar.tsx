"use client";
import Link from "next/link";
import { useLangStore } from "@/store/langStore";
import { translations } from "@/data/translations";
import { Globe, Menu, X, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export function Navbar() {
  const { lang, setLang } = useLangStore();
  const t = translations[lang];
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const toggleLang = () => setLang(lang === "ar" ? "en" : "ar");

  const isHome = pathname === "/";

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/products", label: t.nav.products },
    { href: "/accessories", label: t.nav.accessories },
    { href: "/mobile-apps", label: t.nav.mobileApps },
    { href: "/services", label: t.nav.services },
    { href: "/hardware", label: t.nav.hardware }, // ✅ رابط الهاردوير الجديد
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-white/10 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-4">
            {!isHome && (
              <button 
                onClick={() => router.back()} 
                className="p-2 rounded-lg bg-surface border border-white/10 text-textMuted hover:text-primary transition-colors"
                title={lang === 'ar' ? 'رجوع' : 'Back'}
              >
                <ArrowLeft size={20} />
              </button>
            )}
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-black text-primary">Kenton</span>
              <span className="text-xl font-bold text-textMain">Software</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-6"> {/* تقليل المسافة قليلاً لاستيعاب الرابط الجديد */}
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-textMuted hover:text-primary transition-colors font-medium text-sm lg:text-base">
                {link.label}
              </Link>
            ))}
            <button onClick={toggleLang} className="flex items-center gap-2 bg-surface border border-white/10 px-4 py-2 rounded-lg text-textMain hover:border-primary transition-colors text-sm">
              <Globe size={18} /> {lang === "ar" ? "English" : "Arabic"}
            </button>
          </div>
          <button className="md:hidden text-textMain" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-surface border-b border-white/10 px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="block text-textMuted hover:text-primary py-2 font-medium" onClick={() => setIsOpen(false)}>
              {link.label}
            </Link>
          ))}
          <button onClick={toggleLang} className="flex items-center gap-2 bg-background w-full px-4 py-2 rounded-lg text-textMain mt-2">
            <Globe size={18} /> {lang === "ar" ? "English" : "Arabic"}
          </button>
        </div>
      )}
    </nav>
  );
}
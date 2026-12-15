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
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-xl border-b border-[var(--border)] z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            {!isHome && (
              <button
                onClick={() => router.back()}
                className="p-2 rounded-lg bg-surface border border-[var(--border)] text-textMuted hover:text-primary hover:border-primary transition-colors"
                title={lang === "ar" ? "رجوع" : "Back"}
              >
                <ArrowLeft size={20} />
              </button>
            )}
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-black gold-text">Kenton</span>
              <span className="text-xl font-bold text-textMain">Software</span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-5">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 font-medium text-sm transition-colors ${
                    active ? "text-primary" : "text-textMuted hover:text-primary"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                  )}
                </Link>
              );
            })}

            <button
              onClick={toggleLang}
              className="flex items-center gap-2 bg-surface border border-[var(--border)] px-3.5 py-2 rounded-lg text-textMain hover:border-primary transition-colors text-sm"
            >
              <Globe size={17} className="text-primary" />
              {lang === "ar" ? "English" : "Arabic"}
            </button>
          </div>

          <button
            className="lg:hidden text-textMain"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-surface border-b border-[var(--border)] px-4 pt-3 pb-5 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-textMuted hover:text-primary py-2 font-medium"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 flex items-center justify-end border-t border-[var(--border)]">
            <button
              onClick={toggleLang}
              className="flex items-center gap-2 bg-background border border-[var(--border)] px-4 py-2 rounded-lg text-textMain"
            >
              <Globe size={18} /> {lang === "ar" ? "English" : "Arabic"}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
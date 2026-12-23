"use client";
import Link from "next/link";
import { translations } from "@/data/translations";
import { Menu, X, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export function Navbar() {
  const t = translations;
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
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
    <nav className="fixed top-0 w-full bg-background/70 backdrop-blur-2xl border-b border-[var(--border)] z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            {!isHome && (
              <button
                onClick={() => router.back()}
                className="p-2 rounded-lg bg-surface border border-[var(--border)] text-textMuted hover:text-primary hover:border-primary transition-colors"
                title="Back"
              >
                <ArrowLeft size={20} />
              </button>
            )}
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-2xl font-black gold-text tracking-tight">Kenton</span>
              <span className="text-xl font-bold text-textMain tracking-tight">Software</span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-7">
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
                  {active && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />}
                </Link>
              );
            })}
          </div>

          <button className="lg:hidden text-textMain" onClick={() => setIsOpen(!isOpen)}>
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
        </div>
      )}
    </nav>
  );
}
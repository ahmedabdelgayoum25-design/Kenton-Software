"use client";
import { motion } from "framer-motion";
import { ArrowRight, MonitorSmartphone } from "lucide-react";
import Link from "next/link";
import { useLangStore } from "@/store/langStore";
import { translations } from "@/data/translations";

export function HeroSection() {
  const { lang } = useLangStore();
  const t = translations[lang];

  return (
    <section className="relative pt-36 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center overflow-hidden">
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[130px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-6 max-w-3xl relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-2">
          <MonitorSmartphone size={15} />
          {t.home.badge}
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold text-textMain mb-6 leading-tight">
          {t.home.heroTitle}
        </h1>

        <p className="text-xl text-textMuted mb-8 leading-relaxed">
          {t.home.heroSubtitle}
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link href="/products" className="btn-primary">
            {t.home.exploreProducts}{" "}
            <ArrowRight size={20} className={lang === "ar" ? "rotate-180" : ""} />
          </Link>
          <Link href="/services" className="btn-secondary">
            {t.home.exploreServices}
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
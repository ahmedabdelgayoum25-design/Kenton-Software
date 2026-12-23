"use client";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { translations } from "@/data/translations";

export function HeroSection() {
  const t = translations;

  return (
    <section className="relative pt-36 pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center overflow-hidden">
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-40 left-1/4 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-40 right-1/4 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="space-y-7 max-w-4xl relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass text-primary text-sm font-semibold mb-2">
          <Sparkles size={15} />
          {t.home.badge}
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-textMain leading-[1.1] tracking-tight">
          {t.home.heroTitle.split(" ").slice(0, 2).join(" ")}{" "}
          <span className="gold-text">{t.home.heroTitle.split(" ").slice(2).join(" ")}</span>
        </h1>

        <p className="text-xl text-textMuted max-w-2xl mx-auto leading-relaxed">{t.home.heroSubtitle}</p>

        <div className="flex flex-wrap justify-center gap-4 pt-6">
          <Link href="/products" className="btn-primary">
            {t.home.exploreProducts} <ArrowRight size={20} />
          </Link>
          <Link href="/services" className="btn-secondary">{t.home.exploreServices}</Link>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-8 pt-10 text-sm text-textMuted"
        >
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-primary" />24/7 Support</div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-primary" />Offline Systems</div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-primary" />14-Day Money Back</div>
        </motion.div>
      </motion.div>
    </section>
  );
}
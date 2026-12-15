"use client";
import { useEffect, useState } from "react";
import { useLangStore } from "@/store/langStore";
import { translations } from "@/data/translations";
import { BackButton } from "@/components/BackButton";
import { BellRing, Truck } from "lucide-react";
import { motion } from "framer-motion";

export default function AccessoriesPage() {
  const [mounted, setMounted] = useState(false);
  const { lang } = useLangStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const t = translations[lang].accessories;
  const whatsappNumber = "250796581584";
  const notifyMsg =
    lang === "ar"
      ? "مرحباً، أريد أن أعلمني عند توفر الإكسسوارات التقنية في Kenton Software"
      : "Hello, please notify me when the tech accessories are available at Kenton Software";

  return (
    <main className="min-h-screen bg-background text-textMain pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <BackButton />

        <div className="text-center mt-10 mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase border border-primary/40 bg-primary/10 text-primary mb-4">
            {t.comingSoon}
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-4">
            {t.title}
          </h1>
          <p className="text-xl text-textMuted max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="card max-w-3xl mx-auto text-center relative overflow-hidden p-10 md:p-14 border-primary/30"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
            <Truck size={38} />
          </div>

          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {lang === "ar"
              ? "البضاعة في الطريق إلينا"
              : "Shipment is on the way"}
          </h2>

          <p className="text-textMuted text-lg max-w-xl mx-auto mb-8 leading-relaxed">
            {t.desc}
          </p>

          <div className="max-w-md mx-auto mb-8">
            <div className="flex justify-between text-xs text-textMuted mb-2">
              <span>{lang === "ar" ? "جاري التجهيز والشحن" : "Preparing & Shipping"}</span>
              <span className="text-primary font-bold">85%</span>
            </div>
            <div className="h-2.5 w-full bg-background rounded-full overflow-hidden border border-[var(--border)]">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: "85%",
                  background: "var(--gradient-primary)",
                }}
              />
            </div>
          </div>

          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(notifyMsg)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-3 px-8 py-4"
          >
            <BellRing size={20} />
            {t.notifyMe}
          </a>
        </motion.div>
      </div>
    </main>
  );
}
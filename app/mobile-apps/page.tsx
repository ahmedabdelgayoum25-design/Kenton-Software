"use client";

import { useLangStore } from "@/store/langStore";
import { translations } from "@/data/translations";
import { FiSmartphone, FiUploadCloud, FiSettings, FiMessageCircle } from "react-icons/fi";
import { BackButton } from "@/components/BackButton"; // ✅ استيراد زر الرجوع

export default function MobileAppsPage() {
  const { lang } = useLangStore();
  const t = translations[lang].mobileApps;
  
  // ضع رقم الواتساب الخاص بك هنا (مع رمز الدولة بدون +)
  const whatsappNumber = "966500000000"; 
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(t.whatsappMsg)}`;

  return (
    <div className="min-h-screen bg-background text-textMain pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* ✅ زر الرجوع */}
        <div className="mb-8">
          <BackButton />
        </div>

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-emerald-400">
            {t.heroTitle}
          </h1>
          <p className="text-lg md:text-xl text-textMuted mb-10 leading-relaxed">
            {t.heroDesc}
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-primary hover:bg-primary/90 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-lg shadow-primary/30 transform hover:-translate-y-1"
          >
            <FiMessageCircle className="text-2xl" />
            {t.requestBtn}
          </a>
        </div>

        {/* Features Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">{t.featuresTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-surface p-8 rounded-2xl border border-white/10 shadow-sm hover:border-primary transition-colors">
              <FiSmartphone className="text-4xl text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">{t.f1Title}</h3>
              <p className="text-textMuted">{t.f1Desc}</p>
            </div>
            {/* Feature 2 */}
            <div className="bg-surface p-8 rounded-2xl border border-white/10 shadow-sm hover:border-primary transition-colors">
              <FiUploadCloud className="text-4xl text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">{t.f2Title}</h3>
              <p className="text-textMuted">{t.f2Desc}</p>
            </div>
            {/* Feature 3 */}
            <div className="bg-surface p-8 rounded-2xl border border-white/10 shadow-sm hover:border-primary transition-colors">
              <FiSettings className="text-4xl text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">{t.f3Title}</h3>
              <p className="text-textMuted">{t.f3Desc}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
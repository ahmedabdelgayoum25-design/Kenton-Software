"use client";

import { useLangStore } from "@/store/langStore";
import { translations } from "@/data/translations";
import { FiMonitor, FiBatteryCharging, FiCpu, FiTool, FiZap, FiHardDrive, FiMessageCircle } from "react-icons/fi";
import { BackButton } from "@/components/BackButton";

export default function HardwarePage() {
  const { lang } = useLangStore();
  const t = translations[lang].hardware;
  
  // ✅ رقم الواتساب لرواندا
  const whatsappNumber = "250796581584"; 
  const whatsappMsg = lang === "ar" ? "مرحباً، أريد طلب خدمة صيانة هاردوير" : "Hello, I want to request a hardware repair service";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMsg)}`;

  const services = [
    { icon: <FiMonitor />, title: t.screenRepair, desc: t.screenRepairDesc },
    { icon: <FiBatteryCharging />, title: t.batteryRepair, desc: t.batteryRepairDesc },
    { icon: <FiTool />, title: t.keyboardRepair, desc: t.keyboardRepairDesc },
    { icon: <FiCpu />, title: t.motherboardRepair, desc: t.motherboardRepairDesc },
    { icon: <FiZap />, title: t.cleaning, desc: t.cleaningDesc },
    { icon: <FiHardDrive />, title: t.upgrades, desc: t.upgradesDesc },
  ];

  return (
    <div className="min-h-screen bg-background text-textMain pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-8">
          <BackButton />
        </div>

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-emerald-400">
            {t.title}
          </h1>
          <p className="text-lg md:text-xl text-textMuted mb-10 leading-relaxed">
            {t.subtitle}
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-primary hover:bg-primary/90 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-lg shadow-primary/30 transform hover:-translate-y-1"
          >
            <FiMessageCircle className="text-2xl" />
            {t.orderService}
          </a>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-surface p-8 rounded-2xl border border-white/10 shadow-sm hover:border-primary transition-colors group">
              <div className="text-4xl text-primary mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-textMuted leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
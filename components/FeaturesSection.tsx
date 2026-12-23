"use client";
import { motion } from "framer-motion";
import { Shield, Zap, Headphones, Code } from "lucide-react";
import { translations } from "@/data/translations";

export function FeaturesSection() {
  const t = translations;

  const features = [
    { icon: <Shield size={24} />, title: t.features.f1Title, desc: t.features.f1Desc },
    { icon: <Zap size={24} />, title: t.features.f2Title, desc: t.features.f2Desc },
    { icon: <Headphones size={24} />, title: t.features.f3Title, desc: t.features.f3Desc },
    { icon: <Code size={24} />, title: t.features.f4Title, desc: t.features.f4Desc },
  ];

  return (
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-textMain mb-4 tracking-tight">{t.features.title}</h2>
          <p className="text-textMuted text-lg">{t.features.desc}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group"
            >
              <div className="text-primary mb-5 bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-textMain">{feature.title}</h3>
              <p className="text-textMuted text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
"use client";
import { motion } from "framer-motion";
import { useLangStore } from "@/store/langStore";
import { translations } from "@/data/translations";
import { useEffect, useState } from "react";
import { Target, Eye, Linkedin, Github, Mail, MessageCircle } from "lucide-react"; 
import { BackButton } from "@/components/BackButton";
import Image from "next/image";

export default function AboutPage() {
  const [mounted, setMounted] = useState(false);
  const { lang } = useLangStore();
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  const t = translations[lang];

  return (
    <main className="min-h-screen bg-background text-textMain pt-20">
      <div className="max-w-4xl mx-auto px-4 pt-8">
        <BackButton />
        <section className="py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl font-black mb-6">{t.aboutPage.title}</h1>
            <p className="text-xl text-textMuted leading-relaxed">{t.aboutPage.desc}</p>
          </motion.div>
        </section>
        <section className="py-20 bg-surface rounded-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            <div className="bg-background p-8 rounded-2xl border border-white/10">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">{t.aboutPage.mission}</h3>
              <p className="text-textMuted">{t.aboutPage.missionDesc}</p>
            </div>
            <div className="bg-background p-8 rounded-2xl border border-white/10">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                <Eye size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">{t.aboutPage.vision}</h3>
              <p className="text-textMuted">{t.aboutPage.visionDesc}</p>
            </div>
          </div>
        </section>

        {/* قسم البروفايل */}
        <section className="py-20 bg-surface rounded-2xl border border-white/10 my-10">
          <div className="flex flex-col md:flex-row items-center gap-10 p-8 md:p-12">
            
            {/* صورة المؤسس */}
            <div className="w-40 h-40 md:w-56 md:h-56 relative rounded-full overflow-hidden border-4 border-primary shrink-0 shadow-2xl bg-background flex items-center justify-center">
              <Image
                src="/founder.jpg"
                alt="Founder Profile"
                width={224}
                height={224}
                className="object-cover w-full h-full"
                priority
              />
            </div>
            
            {/* نصوص البروفايل والأزرار */}
            <div className="text-center md:text-right rtl:text-right ltr:md:text-left flex-1">
              <h2 className="text-3xl font-bold mb-2">{t.founder.title}</h2>
              <h3 className="text-xl text-primary font-semibold mb-4">{t.founder.name}</h3>
              <p className="text-textMuted leading-relaxed mb-6">
                {t.founder.bio}
              </p>
              
              {/* أزرار التواصل */}
              <div className="flex justify-center md:justify-start gap-4">
                {/* واتساب / هاتف */}
                <a 
                  href="https://wa.me/962796581584" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="p-3 bg-background rounded-full border border-white/10 hover:border-green-500 hover:text-green-500 transition-colors" 
                  title="WhatsApp"
                >
                  <MessageCircle size={20} />
                </a>
                {/* البريد الإلكتروني */}
                <a 
                  href="mailto:your@email.com" 
                  className="p-3 bg-background rounded-full border border-white/10 hover:border-primary hover:text-primary transition-colors" 
                  title="Email"
                >
                  <Mail size={20} />
                </a>
                {/* لينكد إن */}
                <a 
                  href="https://linkedin.com/in/yourprofile" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="p-3 bg-background rounded-full border border-white/10 hover:border-primary hover:text-primary transition-colors" 
                  title="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                {/* جيت هاب */}
                <a 
                  href="https://github.com/yourprofile" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="p-3 bg-background rounded-full border border-white/10 hover:border-primary hover:text-primary transition-colors" 
                  title="GitHub"
                >
                  <Github size={20} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Monitor, FileText, CheckCircle2, Send } from "lucide-react";

interface SoftwarePopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SoftwarePopup({ isOpen, onClose }: SoftwarePopupProps) {
  const [customProgram, setCustomProgram] = useState("");
  const whatsappNumber = "250796581584";

  const services = [
    { id: 1, title: "Windows 7 Installation", desc: "Install Windows 7 with full activation.", icon: <Monitor size={32} /> },
    { id: 2, title: "Windows 8 / 8.1 Installation", desc: "Install Windows 8 / 8.1 with full activation.", icon: <Monitor size={32} /> },
    { id: 3, title: "Windows 10 Installation", desc: "Install Windows 10 with full activation.", icon: <Monitor size={32} /> },
    { id: 4, title: "Windows 11 Installation", desc: "Install Windows 11 with full activation.", icon: <Monitor size={32} /> },
    { id: 5, title: "Microsoft Office (Full Package)", desc: "Install Word, Excel, PowerPoint, Access with activation.", icon: <FileText size={32} /> },
  ];

  const handleOrder = (serviceTitle: string) => {
    const message = `Hello, I want to order service: ${serviceTitle}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const handleCustomOrder = () => {
    if (!customProgram.trim()) return;
    const message = `Hello, I want to install this program: ${customProgram}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
    setCustomProgram("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-surface rounded-3xl border border-primary/30 shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 md:p-8 relative"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10 bg-black/50 rounded-full p-2">
              <X size={24} />
            </button>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-black text-primary mb-2">Software Services</h2>
              <p className="text-gray-400">Choose the service you need</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {services.map((service) => (
                <div key={service.id} className="bg-background p-4 rounded-2xl border border-white/10 hover:border-primary/50 transition-all flex items-start gap-4 group">
                  <div className="text-primary bg-primary/10 p-3 rounded-xl shrink-0 group-hover:scale-110 transition-transform">{service.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-white text-lg mb-1">{service.title}</h3>
                    <p className="text-gray-400 text-xs mb-3">{service.desc}</p>
                    <div className="flex items-center justify-end">
                      <button
                        onClick={() => handleOrder(service.title)}
                        className="bg-primary text-black px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-opacity-90 transition-all flex items-center gap-1"
                      >
                        <CheckCircle2 size={14} /> Order
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-background p-6 rounded-2xl border border-primary/30">
              <h3 className="font-bold text-white text-lg mb-4 flex items-center gap-2">
                <FileText className="text-primary" size={24} /> Request a Custom Program
              </h3>
              <p className="text-gray-400 text-sm mb-4">Write the name of the program you want to install and we'll contact you via WhatsApp.</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text" value={customProgram} onChange={(e) => setCustomProgram(e.target.value)}
                  placeholder="Program name (e.g., Adobe Photoshop)"
                  className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                />
                <button
                  onClick={handleCustomOrder}
                  disabled={!customProgram.trim()}
                  className="bg-primary text-black px-6 py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={18} /> Send
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
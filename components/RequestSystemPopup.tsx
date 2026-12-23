"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, User, FileText } from "lucide-react";

interface RequestSystemPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RequestSystemPopup({ isOpen, onClose }: RequestSystemPopupProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const whatsappNumber = "250796581584";

  const handleSubmit = () => {
    if (!name.trim() || !description.trim()) return;
    const message = `Hello, I am ${name}.\n\nI want a system with the following specifications:\n${description}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
    setName("");
    setDescription("");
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
            className="bg-surface rounded-3xl border border-primary/30 shadow-2xl w-full max-w-lg p-6 md:p-8 relative"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10 bg-black/50 rounded-full p-2">
              <X size={24} />
            </button>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-black text-primary mb-2">Request Your Custom System</h2>
              <p className="text-gray-400 text-sm">Describe the system you want and we'll contact you via WhatsApp.</p>
            </div>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-white mb-2 flex items-center gap-2">
                  <User size={16} className="text-primary" /> Your Name
                </label>
                <input
                  type="text" value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-white mb-2 flex items-center gap-2">
                  <FileText size={16} className="text-primary" /> System Description
                </label>
                <textarea
                  value={description} onChange={(e) => setDescription(e.target.value)}
                  placeholder="Example: I want a pharmacy management system that supports inventory, sales, and invoices..."
                  rows={4}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>
              <button
                onClick={handleSubmit}
                disabled={!name.trim() || !description.trim()}
                className="w-full bg-primary text-black py-3.5 rounded-xl font-bold hover:bg-opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={18} /> Send via WhatsApp
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
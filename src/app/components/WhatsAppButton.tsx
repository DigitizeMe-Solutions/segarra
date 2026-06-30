"use client";

import { motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useState } from "react";

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* WhatsApp floating button */}
      <motion.a
        href="https://wa.me/34600123456"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg shadow-green-500/30 hover:shadow-green-500/40 transition-shadow"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle size={28} />
      </motion.a>

      {/* Mobile CTA bar */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-100 p-3 sm:hidden shadow-lg shadow-slate-200/50"
      >
        <div className="flex items-center gap-3">
          <a
            href="tel:+34600123456"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold text-sm hover:bg-slate-200 transition-colors"
          >
            Llamar
          </a>
          <a
            href="#contacto"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-cyan-600 text-white font-semibold text-sm hover:bg-cyan-700 transition-colors"
          >
            Reservar cita
          </a>
        </div>
      </motion.div>
    </>
  );
}

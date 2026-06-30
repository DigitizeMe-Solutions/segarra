"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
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
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#6B9080] text-[#FAF9F7] flex items-center justify-center shadow-lg shadow-[#6B9080]/30 hover:shadow-[#6B9080]/40 transition-shadow"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle size={28} />
      </motion.a>

      {/* Mobile CTA bar */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        className="fixed bottom-0 left-0 right-0 z-40 bg-[#FAF9F7] border-t border-[#E8E4E1] p-3 sm:hidden shadow-lg shadow-[#E8E4E1]/50"
      >
        <div className="flex items-center gap-3">
          <a
            href="tel:+34600123456"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#F5F1EC] text-[#2D3436] font-semibold text-sm hover:bg-[#E8E4E1] transition-colors"
          >
            Llamar
          </a>
          <a
            href="#contacto"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#6B9080] text-[#FAF9F7] font-semibold text-sm hover:bg-[#5A7D6E] transition-colors"
          >
            Reservar cita
          </a>
        </div>
      </motion.div>
    </>
  );
}

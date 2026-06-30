"use client";

import { motion } from "framer-motion";
import { Star, Phone, Calendar, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Warm gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F5F1EC] via-[#FAF9F7] to-[#E8E4E1]" />

      {/* Subtle organic shapes */}
      <motion.div
        animate={{ scale: [1, 1.05, 1], opacity: [0.4, 0.5, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-10 w-[500px] h-[500px] rounded-full bg-[#A4C3B2]/20 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute bottom-20 left-10 w-[400px] h-[400px] rounded-full bg-[#D4A574]/15 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.2, 0.3, 0.2] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 6 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#C8B8A6]/10 blur-3xl"
      />

      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #6B9080 1px, transparent 0)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#6B9080]/10 backdrop-blur-sm text-[#6B9080] text-sm font-medium border border-[#6B9080]/10">
            <span className="w-2 h-2 rounded-full bg-[#6B9080] animate-pulse" />
            Abierto ahora
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold text-[#2D3436] tracking-tight leading-tight max-w-5xl mx-auto"
        >
          Recupera tu bienestar
          <br />
          <span className="text-[#6B9080]">desde el primer paso</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 text-lg sm:text-xl text-[#7D8C8A] max-w-2xl mx-auto leading-relaxed"
        >
          Especialistas en Podología y Fisioterapia en Castellón. Diagnóstico
          preciso, tratamientos personalizados y tecnología avanzada para
          ayudarte a vivir sin dolor.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contacto"
            className="group flex items-center gap-2 px-8 py-4 rounded-full bg-[#6B9080] text-white font-semibold text-base hover:bg-[#5A7D6E] transition-all duration-300 shadow-lg shadow-[#6B9080]/20 hover:shadow-[#6B9080]/30 hover:-translate-y-0.5"
          >
            <Calendar size={20} />
            Reservar cita
          </a>
          <a
            href="tel:+34600123456"
            className="group flex items-center gap-2 px-8 py-4 rounded-full bg-white/80 backdrop-blur-sm text-[#2D3436] font-semibold text-base hover:bg-white transition-all duration-300 border border-[#E8E4E1] hover:-translate-y-0.5"
          >
            <Phone size={20} />
            Llamar ahora
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-12 flex items-center justify-center gap-6 flex-wrap"
        >
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className="text-[#D4A574] fill-[#D4A574]"
                />
              ))}
            </div>
            <span className="text-[#2D3436] font-semibold">5.0</span>
            <span className="text-[#7D8C8A]">en Google</span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-[#E8E4E1]" />
          <span className="text-[#7D8C8A] text-sm">+31 reseñas</span>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-[#7D8C8A]/60"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ChevronDown size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Star, Phone, Calendar, ChevronDown, MapPin } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image - fachada */}
      <div className="absolute inset-0">
        <Image
          src="/Fachada.webp"
          alt="Clínica Segarra Podología y Fisioterapia"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Warm overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#2D3436]/70 via-[#2D3436]/50 to-[#2D3436]/80" />
      </div>

      {/* Subtle organic shapes */}
      <motion.div
        animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.4, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-10 w-[500px] h-[500px] rounded-full bg-[#6B9080]/10 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute bottom-20 left-10 w-[400px] h-[400px] rounded-full bg-[#D4A574]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF9F7]/10 backdrop-blur-sm text-[#FAF9F7] text-sm font-medium border border-[#FAF9F7]/20">
            <span className="w-2 h-2 rounded-full bg-[#A4C3B2] animate-pulse" />
            Abierto ahora
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold text-[#FAF9F7] tracking-tight leading-tight max-w-5xl mx-auto"
        >
          Recupera tu bienestar
          <br />
          <span className="text-[#A4C3B2]">desde el primer paso</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 text-lg sm:text-xl text-[#FAF9F7]/80 max-w-2xl mx-auto leading-relaxed"
        >
          Especialistas en Podología y Fisioterapia en Castellón. Diagnóstico
          preciso, tratamientos personalizados y tecnología avanzada para
          ayudarte a vivir sin dolor.
        </motion.p>

        {/* Location badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-6 flex items-center justify-center gap-2 text-[#FAF9F7]/70"
        >
          <MapPin size={16} />
          <span className="text-sm">Castellón de la Plana</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contacto"
            className="group flex items-center gap-2 px-8 py-4 rounded-full bg-[#6B9080] text-[#FAF9F7] font-semibold text-base hover:bg-[#5A7D6E] transition-all duration-300 shadow-lg shadow-[#6B9080]/30 hover:shadow-[#6B9080]/40 hover:-translate-y-0.5"
          >
            <Calendar size={20} />
            Reservar cita
          </a>
          <a
            href="tel:+34623512743"
            className="group flex items-center gap-2 px-8 py-4 rounded-full bg-[#FAF9F7]/15 backdrop-blur-sm text-[#FAF9F7] font-semibold text-base hover:bg-[#FAF9F7]/25 transition-all duration-300 border border-[#FAF9F7]/30 hover:-translate-y-0.5"
          >
            <Phone size={20} />
            623 51 27 43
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
            <span className="text-[#FAF9F7] font-semibold">5.0</span>
            <span className="text-[#FAF9F7]/70">en Google</span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-[#FAF9F7]/20" />
          <span className="text-[#FAF9F7]/70 text-sm">+31 reseñas</span>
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
            className="flex flex-col items-center gap-2 text-[#FAF9F7]/50"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ChevronDown size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

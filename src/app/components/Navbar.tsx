"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Calendar } from "lucide-react";

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#estudio", label: "Estudio" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#proceso", label: "Proceso" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF9F7]/95 backdrop-blur-xl shadow-sm shadow-[#E8E4E1]/50"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <a href="#inicio" className="flex items-center gap-2">
              <span
                className={`text-xl font-bold tracking-tight transition-colors ${
                  scrolled ? "text-[#2D3436]" : "text-[#FAF9F7]"
                }`}
              >
                Segarra
              </span>
              <span
                className={`text-sm font-medium transition-colors ${
                  scrolled ? "text-[#6B9080]" : "text-[#A4C3B2]"
                }`}
              >
                Podología
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:bg-white/10 ${
                    scrolled
                      ? "text-[#7D8C8A] hover:text-[#2D3436]"
                      : "text-[#FAF9F7]/80 hover:text-[#FAF9F7]"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+34623512743"
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  scrolled
                    ? "text-[#7D8C8A] hover:text-[#2D3436] hover:bg-[#F0EBE3]"
                    : "text-[#FAF9F7]/80 hover:text-[#FAF9F7] hover:bg-white/10"
                }`}
              >
                <Phone size={16} />
                <span>623 51 27 43</span>
              </a>
              <a
                href="#contacto"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#6B9080] text-[#FAF9F7] hover:bg-[#5A7D6E] transition-all duration-200 shadow-lg shadow-[#6B9080]/20"
              >
                <Calendar size={16} />
                <span>Reservar cita</span>
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-full transition-colors ${
                scrolled ? "text-[#2D3436]" : "text-[#FAF9F7]"
              }`}
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#FAF9F7] pt-24 px-6 lg:hidden"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-xl text-lg font-medium text-[#2D3436] hover:bg-[#F0EBE3] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-8 flex flex-col gap-3">
              <a
                href="tel:+34623512743"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-full text-base font-medium text-[#2D3436] bg-[#F0EBE3] hover:bg-[#E8E4E1] transition-colors"
              >
                <Phone size={18} />
                <span>623 51 27 43</span>
              </a>
              <a
                href="#contacto"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-full text-base font-semibold bg-[#6B9080] text-[#FAF9F7] hover:bg-[#5A7D6E] transition-colors"
              >
                <Calendar size={18} />
                <span>Reservar cita</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

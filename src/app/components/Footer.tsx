"use client";

import { motion } from "framer-motion";
import { Stethoscope, MapPin, Phone, Mail, Globe, Camera, Heart } from "lucide-react";

const footerLinks = {
  servicios: [
    { label: "Podología general", href: "#servicios" },
    { label: "Fisioterapia", href: "#servicios" },
    { label: "Estudio biomecánico", href: "#estudio" },
    { label: "Plantillas personalizadas", href: "#servicios" },
    { label: "Podología deportiva", href: "#servicios" },
  ],
  legal: [
    { label: "Aviso legal", href: "#" },
    { label: "Política de privacidad", href: "#" },
    { label: "Política de cookies", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#inicio" className="inline-block mb-4">
              <span className="text-xl font-bold text-white tracking-tight">
                Segarra
              </span>
              <span className="text-sm font-medium text-cyan-400 ml-1">
                Podología
              </span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Especialistas en Podología y Fisioterapia en Castellón. Tu
              bienestar es nuestra prioridad.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com/segarrapodologia"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-600 transition-colors"
                aria-label="Facebook"
              >
                <Globe size={18} />
              </a>
              <a
                href="https://instagram.com/segarrapodologia"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-600 transition-colors"
                aria-label="Instagram"
              >
                <Camera size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Stethoscope size={18} className="text-cyan-400" />
              Servicios
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.servicios.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
              <MapPin size={18} className="text-cyan-400" />
              Ubicación
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <MapPin size={16} className="shrink-0 mt-0.5 text-cyan-400" />
                <span>Calle Mayor, 123<br />12001 Castellón de la Plana</span>
              </li>
              <li>
                <a
                  href="tel:+34600123456"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  <Phone size={16} className="shrink-0 text-cyan-400" />
                  +34 600 123 456
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@segarra-podologia.es"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  <Mail size={16} className="shrink-0 text-cyan-400" />
                  info@segarra-podologia.es
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2.5">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Segarra Podología y Fisioterapia. Todos
            los derechos reservados.
          </p>
          <p className="text-sm text-slate-500 flex items-center gap-1">
            Hecho con <Heart size={14} className="text-red-400 fill-red-400" /> en
            Castellón
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Send,
  MessageCircle,
  CheckCircle,
} from "lucide-react";

export default function Contacto() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contacto" className="py-24 bg-[#FAF9F7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#6B9080]/10 text-[#6B9080] text-sm font-semibold mb-4">
            Contacto
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D3436] tracking-tight">
            Reserva tu cita
          </h2>
          <p className="mt-4 text-lg text-[#7D8C8A] max-w-2xl mx-auto">
            Estamos aquí para ayudarte. Elige la forma de contacto que prefieras.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-8">
              {/* Google Maps embed */}
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3079.1234567890123!2d-0.0493!3d39.9857!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDU5JzE4LjUiTiAwwrAwMic1Ny41Ilc!5e0!3m2!1ses!2ses!4v1234567890123!5m2!1ses!2ses"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación Clínica Segarra"
                  className="rounded-2xl"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-4 p-5 rounded-xl bg-[#F5F1EC]">
                  <div className="w-10 h-10 rounded-lg bg-[#6B9080]/10 flex items-center justify-center shrink-0">
                    <Clock size={20} className="text-[#6B9080]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#2D3436] mb-1">Horario</h4>
                    <p className="text-sm text-[#7D8C8A]">Lun - Vie: 9:00 - 20:00</p>
                    <p className="text-sm text-[#7D8C8A]">Sáb: 9:00 - 14:00</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-xl bg-[#F5F1EC]">
                  <div className="w-10 h-10 rounded-lg bg-[#6B9080]/10 flex items-center justify-center shrink-0">
                    <Phone size={20} className="text-[#6B9080]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#2D3436] mb-1">Teléfono</h4>
                    <a href="tel:+34623512743" className="text-sm text-[#6B9080] hover:text-[#5A7D6E] font-medium">
                      +34 623 51 27 43
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-xl bg-[#F5F1EC]">
                  <div className="w-10 h-10 rounded-lg bg-[#6B9080]/10 flex items-center justify-center shrink-0">
                    <Mail size={20} className="text-[#6B9080]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#2D3436] mb-1">Email</h4>
                    <a href="mailto:info@segarra-podologia.es" className="text-sm text-[#6B9080] hover:text-[#5A7D6E] font-medium">
                      info@segarra-podologia.es
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-xl bg-[#F5F1EC]">
                  <div className="w-10 h-10 rounded-lg bg-[#6B9080]/10 flex items-center justify-center shrink-0">
                    <MessageCircle size={20} className="text-[#6B9080]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#2D3436] mb-1">WhatsApp</h4>
                    <a href="https://wa.me/34623512743" className="text-sm text-[#6B9080] hover:text-[#5A7D6E] font-medium">
                      +34 623 51 27 43
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#2D3436] mb-1.5">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#E8E4E1] bg-[#F5F1EC] text-[#2D3436] placeholder-[#7D8C8A] focus:outline-none focus:ring-2 focus:ring-[#6B9080]/20 focus:border-[#6B9080] transition-all"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-[#2D3436] mb-1.5">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#E8E4E1] bg-[#F5F1EC] text-[#2D3436] placeholder-[#7D8C8A] focus:outline-none focus:ring-2 focus:ring-[#6B9080]/20 focus:border-[#6B9080] transition-all"
                    placeholder="600 000 000"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#2D3436] mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-[#E8E4E1] bg-[#F5F1EC] text-[#2D3436] placeholder-[#7D8C8A] focus:outline-none focus:ring-2 focus:ring-[#6B9080]/20 focus:border-[#6B9080] transition-all"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-[#2D3436] mb-1.5">
                  Servicio de interés
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-[#E8E4E1] bg-[#F5F1EC] text-[#2D3436] focus:outline-none focus:ring-2 focus:ring-[#6B9080]/20 focus:border-[#6B9080] transition-all"
                >
                  <option value="">Selecciona un servicio</option>
                  <option value="podologia">Podología general</option>
                  <option value="fisioterapia">Fisioterapia</option>
                  <option value="estudio">Estudio biomecánico</option>
                  <option value="plantillas">Plantillas personalizadas</option>
                  <option value="deportiva">Podología deportiva</option>
                  <option value="infantil">Podología infantil</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#2D3436] mb-1.5">
                  Mensaje (opcional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-[#E8E4E1] bg-[#F5F1EC] text-[#2D3436] placeholder-[#7D8C8A] focus:outline-none focus:ring-2 focus:ring-[#6B9080]/20 focus:border-[#6B9080] transition-all resize-none"
                  placeholder="Cuéntanos brevemente qué necesitas..."
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#6B9080] text-white font-semibold hover:bg-[#5A7D6E] transition-all duration-300 shadow-lg shadow-[#6B9080]/20 hover:shadow-[#6B9080]/30 hover:-translate-y-0.5"
              >
                {submitted ? (
                  <>
                    <CheckCircle size={20} />
                    <span>¡Mensaje enviado!</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Solicitar cita</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

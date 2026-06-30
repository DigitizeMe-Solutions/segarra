"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, ClipboardList, Stethoscope, HeartPulse, ClipboardCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Calendar,
    title: "Pide cita",
    description: "Reserva tu visita por teléfono, WhatsApp o a través de nuestro formulario online.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Valoración",
    description: "Te escuchamos, conocemos tu historial y evaluamos tu situación actual.",
  },
  {
    number: "03",
    icon: Stethoscope,
    title: "Diagnóstico",
    description: "Realizamos las pruebas necesarias para identificar el origen del problema.",
  },
  {
    number: "04",
    icon: HeartPulse,
    title: "Tratamiento",
    description: "Aplicamos el plan terapéutico más adecuado para tu caso específico.",
  },
  {
    number: "05",
    icon: ClipboardCheck,
    title: "Seguimiento",
    description: "Controlamos tu evolución y ajustamos el tratamiento hasta lograr el objetivo.",
  },
];

export default function Proceso() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="proceso" className="py-24 bg-[#FAF9F7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#6B9080]/10 text-[#6B9080] text-sm font-semibold mb-4">
            Cómo trabajamos
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D3436] tracking-tight">
            Nuestro proceso
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line for mobile */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#A4C3B2]/30 via-[#6B9080]/40 to-[#A4C3B2]/30 md:hidden" />

          {/* Horizontal line for desktop */}
          <div className="hidden md:block absolute top-20 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-[#A4C3B2]/30 via-[#6B9080]/40 to-[#A4C3B2]/30" />

          <div className="grid md:grid-cols-5 gap-8 md:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
                className="relative flex md:flex-col items-start md:items-center gap-6 md:gap-0 md:text-center"
              >
                {/* Number circle */}
                <div className="relative z-10 shrink-0 w-16 h-16 rounded-full bg-[#6B9080] flex items-center justify-center shadow-lg shadow-[#6B9080]/30 md:mb-8">
                  <step.icon size={24} className="text-[#FAF9F7]" />
                </div>

                {/* Content */}
                <div className="md:px-2">
                  <span className="text-xs font-bold text-[#6B9080] tracking-wider uppercase mb-1 block">
                    {step.number}
                  </span>
                  <h3 className="text-lg font-bold text-[#2D3436] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#7D8C8A] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

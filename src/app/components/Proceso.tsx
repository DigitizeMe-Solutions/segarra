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
    <section id="proceso" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-50 text-cyan-700 text-sm font-semibold mb-4">
            Cómo trabajamos
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            Nuestro proceso
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line for mobile */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-200 via-cyan-400 to-cyan-200 md:hidden" />

          {/* Horizontal line for desktop */}
          <div className="hidden md:block absolute top-20 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-cyan-200 via-cyan-400 to-cyan-200" />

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
                <div className="relative z-10 shrink-0 w-16 h-16 rounded-full bg-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/30 md:mb-8">
                  <step.icon size={24} className="text-white" />
                </div>

                {/* Content */}
                <div className="md:px-2">
                  <span className="text-xs font-bold text-cyan-500 tracking-wider uppercase mb-1 block">
                    {step.number}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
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

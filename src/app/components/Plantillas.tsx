"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Layers, ScanLine, PenTool, Factory, CheckCircle } from "lucide-react";

const processSteps = [
  {
    icon: ScanLine,
    title: "Escaneo",
    description: "Digitalización 3D de la estructura de tu pie",
  },
  {
    icon: PenTool,
    title: "Estudio",
    description: "Análisis biomecánico completo",
  },
  {
    icon: Layers,
    title: "Diseño",
    description: "Modelado CAD personalizado",
  },
  {
    icon: Factory,
    title: "Fabricación",
    description: "Producción con materiales de alta calidad",
  },
  {
    icon: CheckCircle,
    title: "Adaptación",
    description: "Ajuste final y seguimiento",
  },
];

export default function Plantillas() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-[#F5F1EC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#6B9080]/10 text-[#6B9080] text-sm font-semibold mb-4">
            A medida
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D3436] tracking-tight mb-4">
            Plantillas personalizadas
          </h2>
          <p className="text-lg text-[#7D8C8A] max-w-2xl mx-auto">
            Diseñadas a partir de un estudio biomecánico completo para ofrecerte
            el máximo confort y corrección
          </p>
        </motion.div>

        {/* Process steps - visual removed temporarily */}
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-[#A4C3B2]/30 via-[#6B9080]/40 to-[#A4C3B2]/30" />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 w-12 h-12 rounded-full bg-[#6B9080] flex items-center justify-center mb-4 shadow-lg shadow-[#6B9080]/30">
                  <step.icon size={20} className="text-[#FAF9F7]" />
                </div>
                <h4 className="font-semibold text-[#2D3436] mb-1">{step.title}</h4>
                <p className="text-sm text-[#7D8C8A]">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

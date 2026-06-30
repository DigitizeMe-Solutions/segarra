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

        {/* 3D-like visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mb-16 mx-auto max-w-lg"
        >
          <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-[#6B9080] to-[#A4C3B2] p-1 shadow-2xl shadow-[#6B9080]/20">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#A4C3B2] to-[#6B9080] opacity-50 blur-xl" />
            <div className="relative h-full rounded-[22px] bg-[#FAF9F7] flex items-center justify-center overflow-hidden">
              <div className="text-center">
                <motion.div
                  animate={{ y: [0, -10, 0], rotateY: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="mb-4"
                >
                  <Layers size={80} className="text-[#6B9080] mx-auto" strokeWidth={1.5} />
                </motion.div>
                <p className="text-[#7D8C8A] text-sm font-medium">Render 3D</p>
                <p className="text-[#2D3436] font-bold text-lg">Plantilla ortopédica</p>
              </div>
              {/* Grid lines */}
              <div className="absolute inset-0 opacity-10">
                <div className="h-full w-full" style={{
                  backgroundImage: `linear-gradient(to right, #6B9080 1px, transparent 1px), linear-gradient(to bottom, #6B9080 1px, transparent 1px)`,
                  backgroundSize: '40px 40px'
                }} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Process steps */}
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

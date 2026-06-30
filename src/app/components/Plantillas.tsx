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
    <section className="py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-50 text-cyan-700 text-sm font-semibold mb-4">
            A medida
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">
            Plantillas personalizadas
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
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
          <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-cyan-500 to-blue-600 p-1 shadow-2xl shadow-cyan-500/20">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-500 opacity-50 blur-xl" />
            <div className="relative h-full rounded-[22px] bg-white flex items-center justify-center overflow-hidden">
              <div className="text-center">
                <motion.div
                  animate={{ y: [0, -10, 0], rotateY: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="mb-4"
                >
                  <Layers size={80} className="text-cyan-500 mx-auto" strokeWidth={1.5} />
                </motion.div>
                <p className="text-slate-400 text-sm font-medium">Render 3D</p>
                <p className="text-slate-800 font-bold text-lg">Plantilla ortopédica</p>
              </div>
              {/* Grid lines */}
              <div className="absolute inset-0 opacity-10">
                <div className="h-full w-full" style={{
                  backgroundImage: `linear-gradient(to right, #0e7490 1px, transparent 1px), linear-gradient(to bottom, #0e7490 1px, transparent 1px)`,
                  backgroundSize: '40px 40px'
                }} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Process steps */}
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-cyan-200 via-cyan-400 to-cyan-200" />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 w-12 h-12 rounded-full bg-cyan-500 flex items-center justify-center mb-4 shadow-lg shadow-cyan-500/30">
                  <step.icon size={20} className="text-white" />
                </div>
                <h4 className="font-semibold text-slate-900 mb-1">{step.title}</h4>
                <p className="text-sm text-slate-500">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

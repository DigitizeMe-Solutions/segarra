"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Footprints, Scan, Video, ClipboardCheck, Stethoscope } from "lucide-react";

const steps = [
  {
    icon: Scan,
    title: "Análisis",
    description: "Evaluación detallada de la estructura y función del pie",
  },
  {
    icon: Video,
    title: "Grabación en movimiento",
    description: "Estudio dinámico de la marcha con tecnología avanzada",
  },
  {
    icon: ClipboardCheck,
    title: "Diagnóstico",
    description: "Informe completo con conclusiones y recomendaciones",
  },
  {
    icon: Stethoscope,
    title: "Tratamiento",
    description: "Plan terapéutico personalizado para tu caso",
  },
];

export default function EstudioBiomecanico() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="estudio" className="py-24 bg-[#2D3436] text-[#FAF9F7] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#6B9080]/20 text-[#A4C3B2] text-sm font-semibold mb-6">
              Tecnología avanzada
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Estudio biomecánico
              <br />
              <span className="text-[#A4C3B2]">de la pisada</span>
            </h2>
            <p className="text-lg text-[#7D8C8A] leading-relaxed mb-10">
              Analizamos tu pisada con precisión milimétrica para detectar
              desequilibrios, prevenir lesiones y diseñar el tratamiento más
              efectivo para ti.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="group flex items-start gap-4 p-5 rounded-xl bg-[#FAF9F7]/5 hover:bg-[#FAF9F7]/10 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#6B9080]/20 flex items-center justify-center shrink-0 group-hover:bg-[#6B9080]/30 transition-colors">
                    <step.icon size={20} className="text-[#A4C3B2]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#FAF9F7] mb-1">{step.title}</h4>
                    <p className="text-sm text-[#7D8C8A] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-80 h-80 sm:w-96 sm:h-96">
              {/* Animated footprint */}
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="relative">
                  <Footprints size={200} className="text-[#6B9080]/20" strokeWidth={1} />
                  <motion.div
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <Footprints size={200} className="text-[#A4C3B2]/30" strokeWidth={1} />
                  </motion.div>
                </div>
              </motion.div>

              {/* Orbiting dots */}
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 8 + i * 2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0"
                  style={{ padding: `${i * 30}px` }}
                >
                  <div className="w-full h-full rounded-full border border-[#6B9080]/10" />
                  <div
                    className="absolute w-2 h-2 rounded-full bg-[#A4C3B2]/60"
                    style={{ top: 0, left: "50%", transform: "translateX(-50%)" }}
                  />
                </motion.div>
              ))}

              {/* Center label */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#A4C3B2] mb-1">98%</div>
                  <div className="text-sm text-[#7D8C8A]">de precisión</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

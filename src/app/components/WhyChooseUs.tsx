"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Cpu, Award, TrendingUp } from "lucide-react";

const reasons = [
  {
    icon: Heart,
    title: "Atención personalizada",
    description:
      "Cada paciente es único. Diseñamos tratamientos a medida, escuchando tus necesidades y acompañándote en todo el proceso.",
  },
  {
    icon: Cpu,
    title: "Tecnología avanzada",
    description:
      "Equipamiento de última generación para diagnósticos precisos y tratamientos efectivos. Estudios biomecánicos digitales y escaneo 3D.",
  },
  {
    icon: Award,
    title: "Experiencia",
    description:
      "Más de 15 años dedicados exclusivamente a la podología y fisioterapia. Formación continua y especialización en técnicas innovadoras.",
  },
  {
    icon: TrendingUp,
    title: "Resultados duraderos",
    description:
      "No buscamos soluciones temporales. Nuestro objetivo es resolver el problema de raíz para que disfrutes de una mejora real y sostenible.",
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-[#FAF9F7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#6B9080]/10 text-[#6B9080] text-sm font-semibold mb-4">
            Diferencia
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D3436] tracking-tight">
            ¿Por qué elegirnos?
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              className="group relative p-8 sm:p-10 rounded-3xl bg-[#F5F1EC] hover:bg-[#FAF9F7] border border-transparent hover:border-[#E8E4E1] hover:shadow-xl hover:shadow-[#E8E4E1]/50 transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#6B9080]/10 flex items-center justify-center mb-6 group-hover:bg-[#6B9080] transition-colors duration-500">
                <reason.icon
                  size={28}
                  className="text-[#6B9080] group-hover:text-[#FAF9F7] transition-colors duration-500"
                />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2D3436] mb-3">
                {reason.title}
              </h3>
              <p className="text-[#7D8C8A] leading-relaxed text-base">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

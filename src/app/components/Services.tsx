"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Stethoscope,
  Scissors,
  Fingerprint,
  Bug,
  CircleDot,
  Flower2,
  Baby,
  Dumbbell,
  HeartPulse,
  Activity,
  Zap,
  Bone,
  Target,
  Syringe,
  Hand,
} from "lucide-react";

const podologiaServices = [
  { icon: Scissors, label: "Quiropodia" },
  { icon: Fingerprint, label: "Uñas encarnadas" },
  { icon: Bug, label: "Hongos" },
  { icon: CircleDot, label: "Callosidades" },
  { icon: Flower2, label: "Papilomas" },
  { icon: Dumbbell, label: "Podología deportiva" },
  { icon: Baby, label: "Podología infantil" },
];

const fisioterapiaServices = [
  { icon: HeartPulse, label: "Rehabilitación" },
  { icon: Activity, label: "Lesiones deportivas" },
  { icon: Zap, label: "Contracturas" },
  { icon: Bone, label: "Dolor lumbar" },
  { icon: Target, label: "Cervicales" },
  { icon: Syringe, label: "Punción seca" },
  { icon: Hand, label: "Terapia manual" },
];

function ServiceCard({
  icon: Icon,
  label,
  index,
}: {
  icon: React.ElementType;
  label: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group flex flex-col items-center p-6 rounded-2xl bg-[#FAF9F7] border border-[#E8E4E1] hover:border-[#A4C3B2] hover:shadow-lg hover:shadow-[#A4C3B2]/10 transition-all duration-300 cursor-pointer"
    >
      <div className="w-14 h-14 rounded-2xl bg-[#F0EBE3] flex items-center justify-center mb-4 group-hover:bg-[#6B9080]/10 transition-colors duration-300">
        <Icon size={28} className="text-[#7D8C8A] group-hover:text-[#6B9080] transition-colors duration-300" />
      </div>
      <span className="text-sm font-semibold text-[#2D3436] text-center group-hover:text-[#6B9080] transition-colors duration-300">
        {label}
      </span>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="servicios" className="py-24 bg-[#FAF9F7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#6B9080]/10 text-[#6B9080] text-sm font-semibold mb-4">
            Nuestros servicios
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D3436] tracking-tight">
            Especialidades
          </h2>
          <p className="mt-4 text-lg text-[#7D8C8A] max-w-2xl mx-auto">
            Tratamientos especializados con la última tecnología y un equipo
            humano de excelencia
          </p>
        </motion.div>

        {/* Podología */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-10 h-10 rounded-xl bg-[#6B9080]/10 flex items-center justify-center">
              <Stethoscope size={20} className="text-[#6B9080]" />
            </div>
            <h3 className="text-2xl font-bold text-[#2D3436]">Podología</h3>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {podologiaServices.map((service, index) => (
              <ServiceCard key={service.label} {...service} index={index} />
            ))}
          </div>
        </div>

        {/* Fisioterapia */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-10 h-10 rounded-xl bg-[#6B9080]/10 flex items-center justify-center">
              <Activity size={20} className="text-[#6B9080]" />
            </div>
            <h3 className="text-2xl font-bold text-[#2D3436]">Fisioterapia</h3>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {fisioterapiaServices.map((service, index) => (
              <ServiceCard key={service.label} {...service} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

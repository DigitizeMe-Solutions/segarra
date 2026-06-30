"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import {
  Users,
  Footprints,
  Layers,
  Sparkles,
  Building2,
} from "lucide-react";

const trustItems = [
  {
    icon: Users,
    text: "Más de 2.000 pacientes satisfechos",
  },
  {
    icon: Footprints,
    text: "Estudio biomecánico de la pisada",
  },
  {
    icon: Layers,
    text: "Plantillas personalizadas",
  },
  {
    icon: Sparkles,
    text: "Tratamientos individualizados",
  },
  {
    icon: Building2,
    text: "Clínica moderna",
  },
];

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function TrustSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 bg-[#F5F1EC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
        >
          {trustItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col items-center text-center p-6 rounded-2xl bg-[#FAF9F7] shadow-sm shadow-[#E8E4E1]/50 hover:shadow-md hover:shadow-[#E8E4E1]/60 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-[#6B9080]/10 flex items-center justify-center mb-4 group-hover:bg-[#6B9080]/20 transition-colors duration-300">
                <item.icon size={24} className="text-[#6B9080]" />
              </div>
              <p className="text-sm font-medium text-[#2D3436] leading-snug">
                {item.text}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center"
        >
          <div className="p-8">
            <div className="text-4xl sm:text-5xl font-bold text-[#6B9080]">
              <AnimatedCounter target={2000} suffix="+" />
            </div>
            <p className="mt-2 text-[#7D8C8A] font-medium">Pacientes atendidos</p>
          </div>
          <div className="p-8">
            <div className="text-4xl sm:text-5xl font-bold text-[#6B9080]">
              <AnimatedCounter target={15} suffix="+" />
            </div>
            <p className="mt-2 text-[#7D8C8A] font-medium">Años de experiencia</p>
          </div>
          <div className="p-8">
            <div className="text-4xl sm:text-5xl font-bold text-[#6B9080]">
              <AnimatedCounter target={5} suffix=".0" />
            </div>
            <p className="mt-2 text-[#7D8C8A] font-medium">Valoración en Google</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

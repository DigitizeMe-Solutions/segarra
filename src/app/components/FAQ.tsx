"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "¿Necesito cita previa?",
    answer:
      "Sí, recomendamos pedir cita previa para garantizarte la mejor atención y evitar esperas. Puedes reservar por teléfono, WhatsApp o a través de nuestro formulario online. También atendemos urgencias sin cita previa cuando es posible.",
  },
  {
    question: "¿Cuánto dura una sesión?",
    answer:
      "La duración depende del tipo de tratamiento. Una consulta de podología general suele durar entre 30 y 45 minutos. Las sesiones de fisioterapia suelen ser de 45 a 60 minutos. El estudio biomecánico completo requiere aproximadamente 1 hora.",
  },
  {
    question: "¿Trabajáis con deportistas?",
    answer:
      "Absolutamente. Tenemos amplia experiencia en podología y fisioterapia deportiva. Trabajamos con deportistas de todos los niveles, desde aficionados hasta profesionales, ayudándoles a prevenir lesiones, recuperarse y mejorar su rendimiento.",
  },
  {
    question: "¿Hacéis plantillas?",
    answer:
      "Sí, diseñamos y fabricamos plantillas ortopédicas personalizadas a medida. Realizamos primero un estudio biomecánico completo para crear plantillas que se adapten perfectamente a tu pisada y corrijan tus problemas específicos.",
  },
  {
    question: "¿Cuánto cuesta un estudio biomecánico?",
    answer:
      "El precio del estudio biomecánico completo incluye la evaluación, la grabación en movimiento, el informe detallado y la recomendación de tratamiento. Contacta con nosotros para conocer nuestras tarifas actualizadas, ya que ofrecemos diferentes opciones según tus necesidades.",
  },
];

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="border-b border-[#E8E4E1] last:border-0"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-6 text-left group"
        aria-expanded={isOpen}
      >
        <span className="text-base sm:text-lg font-semibold text-[#2D3436] pr-4 group-hover:text-[#6B9080] transition-colors">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 w-8 h-8 rounded-full bg-[#F0EBE3] group-hover:bg-[#6B9080]/10 flex items-center justify-center transition-colors"
        >
          <ChevronDown
            size={18}
            className="text-[#7D8C8A] group-hover:text-[#6B9080] transition-colors"
          />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-[#7D8C8A] leading-relaxed">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-[#F5F1EC]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#6B9080]/10 text-[#6B9080] text-sm font-semibold mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D3436] tracking-tight">
            Preguntas frecuentes
          </h2>
        </motion.div>

        <div className="bg-[#FAF9F7] rounded-2xl p-6 sm:p-8 shadow-sm shadow-[#E8E4E1]/50">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              index={index}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

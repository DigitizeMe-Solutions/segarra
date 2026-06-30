"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    text: "Profesional de diez, me realizó un estudio de la pisada y las plantillas han aliviado mis molestias.",
    author: "Juanjo Gómez",
    rating: 5,
  },
  {
    text: "Muy buen trato por parte de Toni y muy profesional. Totalmente recomendable.",
    author: "Lázaro",
    rating: 5,
  },
  {
    text: "Un gran profesional y muy agradable. La clínica está muy bien equipada y el trato es excelente.",
    author: "Alejandro",
    rating: 5,
  },
  {
    text: "Llevo años con problemas de pies y aquí por fin encontré solución. Muy satisfecho con el resultado.",
    author: "María S.",
    rating: 5,
  },
  {
    text: "La fisioterapia me ayudó muchísimo con mi dolor de espalda. Grandes profesionales.",
    author: "Carlos R.",
    rating: 5,
  },
  {
    text: "Excelente atención para mi hijo. Muy pacientes y profesionales con los más pequeños.",
    author: "Ana L.",
    rating: 5,
  },
];

function ReviewCard({
  review,
  index,
}: {
  review: (typeof reviews)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative p-8 rounded-2xl bg-[#FAF9F7] border border-[#E8E4E1] hover:border-[#A4C3B2] hover:shadow-lg hover:shadow-[#A4C3B2]/10 transition-all duration-300"
    >
      <Quote
        size={24}
        className="text-[#A4C3B2] mb-4 group-hover:text-[#6B9080] transition-colors"
      />
      <div className="flex gap-1 mb-4">
        {[...Array(review.rating)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className="text-[#D4A574] fill-[#D4A574]"
          />
        ))}
      </div>
      <p className="text-[#7D8C8A] leading-relaxed mb-6 text-sm">
        "{review.text}"
      </p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#6B9080]/10 flex items-center justify-center">
          <span className="text-[#6B9080] font-semibold text-sm">
            {review.author[0]}
          </span>
        </div>
        <span className="font-semibold text-[#2D3436] text-sm">
          {review.author}
        </span>
      </div>
    </motion.div>
  );
}

export default function Opiniones() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="opiniones" className="py-24 bg-[#F5F1EC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#6B9080]/10 text-[#6B9080] text-sm font-semibold mb-4">
            Testimonios
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D3436] tracking-tight mb-4">
            Lo que dicen nuestros pacientes
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className="text-[#D4A574] fill-[#D4A574]"
                />
              ))}
            </div>
            <span className="font-bold text-[#2D3436]">5.0</span>
            <span className="text-[#7D8C8A]">· +31 reseñas en Google</span>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <ReviewCard key={index} review={review} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

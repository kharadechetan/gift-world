"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

const REVIEWS = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Interior Designer",
    quote: "The craftsmanship is unparalleled. I specify Nova & Oak for almost all my high-end residential projects now.",
    rating: 5
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Verified Buyer",
    quote: "Our dining table is stunning. It has completely transformed the room. Delivery was seamless and professional.",
    rating: 5
  },
  {
    id: 3,
    name: "Emma Thompson",
    role: "Verified Buyer",
    quote: "Beautiful, understated design that doesn't scream for attention but always receives compliments.",
    rating: 5
  },
  {
    id: 4,
    name: "David Wright",
    role: "Architect",
    quote: "The materials used speak for themselves. You can feel the quality in the weight and finish of every piece.",
    rating: 5
  }
];

export function Testimonials() {
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-24 bg-[#EADDCD] overflow-hidden relative">
      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-16 text-center">
        <RevealOnScroll>
          <span className="text-[#B5652D] font-medium tracking-widest text-sm uppercase mb-4 block text-center">Testimonials</span>
          <h2 className="font-heading text-3xl md:text-4xl text-center">Don't just take our word for it</h2>
        </RevealOnScroll>
      </div>

      {/* Fade masks for edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#EADDCD] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#EADDCD] to-transparent z-10 pointer-events-none" />

      <div ref={containerRef} className="w-full relative py-4">
        <motion.div 
          className="flex gap-6 md:gap-8 px-6 md:px-24 cursor-grab active:cursor-grabbing w-max"
          drag="x"
          dragConstraints={{ left: -1200, right: 0 }}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={() => setTimeout(() => setIsDragging(false), 150)}
        >
          {REVIEWS.map((review, i) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="w-[300px] md:w-[400px] shrink-0 bg-[#F7F3EE] p-8 md:p-10 rounded-xl shadow-sm select-none"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-[#B08D57]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-lg md:text-xl font-heading leading-relaxed text-[#241F1B] mb-8">
                "{review.quote}"
              </p>
              
              <div>
                <p className="font-medium text-[#241F1B]">{review.name}</p>
                <p className="text-sm text-[#7C8265]">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

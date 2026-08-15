"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { useCartStore } from "@/lib/cart-store";
import { ShoppingBag } from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

export function FeaturedCarousel({ products }: { products: Product[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const { addItem } = useCartStore();

  return (
    <section className="py-24 overflow-hidden bg-[#F7F3EE]">
      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-12">
        <RevealOnScroll>
          <h2 className="font-heading text-3xl md:text-4xl text-center">Featured Collection</h2>
          <p className="text-center text-[#7C8265] mt-4 max-w-xl mx-auto">
            Discover our most coveted pieces, designed to elevate your everyday living spaces with quiet sophistication.
          </p>
        </RevealOnScroll>
      </div>

      <div ref={containerRef} className="w-full relative h-[500px]">
        <motion.div 
          style={{ x }}
          className="absolute left-0 top-0 flex gap-6 md:gap-12 px-6 md:px-12 cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: -1000, right: 0 }}
        >
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              className="w-[280px] md:w-[350px] shrink-0 group perspective-1000"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="relative h-[350px] md:h-[450px] rounded-md overflow-hidden bg-white mb-4 transition-transform duration-500 group-hover:rotate-y-[-5deg] group-hover:rotate-x-[5deg]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  unoptimized
                />
                
                {/* Add to cart micro-interaction overlay */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <button 
                  onClick={() => addItem(product)}
                  className="absolute bottom-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#B5652D] hover:text-white"
                  aria-label={`Add ${product.name} to cart`}
                >
                  <ShoppingBag className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex justify-between items-start">
                <h3 className="font-medium text-lg">{product.name}</h3>
                <span className="text-[#7C8265]">${product.price.toLocaleString()}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

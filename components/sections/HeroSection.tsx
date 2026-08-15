"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";

export function HeroSection({ imageSrc }: { imageSrc: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const scale = useTransform(scrollY, [0, 1000], [1, 1.1]);

  useEffect(() => {
    if (!textRef.current) return;
    
    const ctx = gsap.context(() => {
      const innerSpans = textRef.current?.querySelectorAll(".hero-word");
      if (innerSpans) {
        gsap.to(innerSpans, {
          y: 0,
          duration: 1,
          stagger: 0.05,
          ease: "power4.out",
          delay: 1.2, // wait for preloader
        });
      }
    }, textRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative h-screen w-full overflow-hidden bg-[#241F1B]"
    >
      <motion.div 
        className="absolute inset-0 w-full h-full"
        style={{ y, scale }}
      >
        <Image
          src="https://images.unsplash.com/photo-1618220179428-22790b46a0eb?q=80&w=1920&auto=format&fit=crop"
          alt="Modern living room with premium furniture"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#241F1B]/60 to-transparent" />
      </motion.div>

      <div className="absolute inset-0 flex flex-col justify-end pb-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <h1 
          ref={textRef}
          className="font-heading text-5xl md:text-[7vw] leading-[1.1] text-[#F7F3EE] max-w-4xl mb-8"
        >
          {"Form and function, perfectly balanced.".split(" ").map((word, i) => (
            <span key={i} className="inline-block overflow-hidden relative mr-[2vw]">
              <span className="hero-word inline-block translate-y-[120%]">{word}</span>
            </span>
          ))}
        </h1>
        
        <div className="flex flex-col sm:flex-row gap-4 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.8 }}
          >
            <MagneticButton className="bg-[#F7F3EE] text-[#241F1B] px-8 py-4 rounded-full font-medium tracking-wide flex items-center gap-2 hover:bg-[#EADDCD] transition-colors">
              Explore Collection
            </MagneticButton>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.1, duration: 0.8 }}
          >
            <MagneticButton className="border border-[#F7F3EE]/30 text-[#F7F3EE] px-8 py-4 rounded-full font-medium tracking-wide backdrop-blur-sm hover:bg-[#F7F3EE]/10 transition-colors">
              Our Story
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

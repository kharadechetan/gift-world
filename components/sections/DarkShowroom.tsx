"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const duration = 2000; // 2 seconds

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function (easeOutExpo)
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setDisplayValue(Math.floor(easeProgress * value));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

export function DarkShowroom() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative py-32 px-6 md:px-12 bg-[#161311] text-[#F7F3EE] overflow-hidden"
    >
      {/* Subtle grain texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      />
      
      {/* Radial spotlight following cursor */}
      <div 
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none blur-[100px] opacity-20 bg-[#B5652D] hidden md:block transition-opacity duration-300"
        style={{
          left: mousePos.x - 300,
          top: mousePos.y - 300,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center">
        <RevealOnScroll>
          <span className="text-[#B08D57] font-medium tracking-widest text-sm uppercase mb-4 block text-center">The Showroom</span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-center max-w-4xl leading-tight">
            Designed for life. Built to be lived in.
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24 mt-24 w-full">
          <RevealOnScroll direction="up" delay={0.2} className="text-center">
            <div className="font-heading text-6xl md:text-7xl mb-4 text-[#B5652D]">
              <AnimatedNumber value={15000} suffix="+" />
            </div>
            <p className="text-[#F7F3EE]/60 text-lg uppercase tracking-wider">Pieces Delivered</p>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delay={0.4} className="text-center">
            <div className="font-heading text-6xl md:text-7xl mb-4 text-[#B5652D]">
              <AnimatedNumber value={40} suffix="+" />
            </div>
            <p className="text-[#F7F3EE]/60 text-lg uppercase tracking-wider">Global Cities</p>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delay={0.6} className="text-center">
            <div className="font-heading text-6xl md:text-7xl mb-4 text-[#B5652D]">
              <AnimatedNumber value={4.9} suffix="★" />
            </div>
            <p className="text-[#F7F3EE]/60 text-lg uppercase tracking-wider">Average Rating</p>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

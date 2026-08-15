"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  text: string;
  className?: string;
  speed?: number; // lower is slower
}

export function Marquee({ text, className, speed = 1 }: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef1 = useRef<HTMLDivElement>(null);
  const textRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef1.current || !textRef2.current) return;

    let xPercent = 0;
    let direction = -1;
    let animationFrameId: number;

    const animate = () => {
      if (xPercent < -100) {
        xPercent = 0;
      } else if (xPercent > 0) {
        xPercent = -100;
      }
      
      if (textRef1.current && textRef2.current) {
        gsap.set(textRef1.current, { xPercent });
        gsap.set(textRef2.current, { xPercent });
      }
      
      xPercent += speed * direction;
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [speed]);

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden flex whitespace-nowrap", className)}
    >
      <div ref={textRef1} className="relative flex whitespace-nowrap pr-10">
        {text}
      </div>
      <div ref={textRef2} className="relative flex whitespace-nowrap pr-10 absolute left-full top-0">
        {text}
      </div>
    </div>
  );
}

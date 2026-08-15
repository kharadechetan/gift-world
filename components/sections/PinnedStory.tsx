"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// We need to register plugins for GSAP
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STORY_IMAGES = [
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1200&auto=format&fit=crop", // Materials
  "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1200&auto=format&fit=crop", // Craft
  "https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=1200&auto=format&fit=crop", // Home
];

export function PinnedStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!sectionRef.current || !imageContainerRef.current || !textContainerRef.current) return;

    const ctx = gsap.context(() => {
      const images = gsap.utils.toArray<HTMLImageElement>(".story-image");
      const texts = gsap.utils.toArray<HTMLDivElement>(".story-text");

      // Pin the entire section
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=300%", // Scroll for 3 screen heights
        pin: true,
        scrub: 1,
      });

      // Crossfade images
      images.forEach((img, i) => {
        if (i === 0) return; // First image stays visible initially
        
        gsap.fromTo(
          img,
          { opacity: 0 },
          {
            opacity: 1,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: () => `top+=${(i - 0.5) * 100}% top`,
              end: () => `top+=${i * 100}% top`,
              scrub: 1,
            }
          }
        );
      });

      // Slide in/out text blocks
      texts.forEach((text, i) => {
        gsap.fromTo(
          text,
          { opacity: 0, y: 50 },
          {
            opacity: i === 0 ? 1 : 1, // First text is visible quickly
            y: 0,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: () => i === 0 ? "top top" : `top+=${(i - 0.5) * 100}% top`,
              end: () => i === 0 ? "top+=50% top" : `top+=${i * 100}% top`,
              scrub: 1,
              toggleActions: "play reverse play reverse",
            }
          }
        );

        // Fade out previous text
        if (i < texts.length - 1) {
          gsap.to(text, {
            opacity: 0,
            y: -50,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: () => `top+=${(i + 0.5) * 100}% top`,
              end: () => `top+=${(i + 1) * 100}% top`,
              scrub: 1,
            }
          });
        }
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div>
      <section ref={sectionRef} className="h-screen w-full bg-[#EADDCD] flex overflow-hidden">
        <div className="flex w-full h-full max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-24">
          
          {/* Left: Text Content */}
          <div ref={textContainerRef} className="w-full md:w-1/2 flex flex-col justify-center relative">
            <div className="story-text absolute left-0 w-full md:pr-12">
              <span className="text-[#B5652D] font-medium tracking-widest text-sm uppercase mb-4 block">01 / The Materials</span>
              <h2 className="font-heading text-4xl md:text-5xl mb-6">Sourced with intention.</h2>
              <p className="text-[#7C8265] text-lg leading-relaxed max-w-md">
                We travel the globe to find the finest sustainable hardwoods, natural linens, and pure brass. Every piece begins with a deep respect for the raw materials.
              </p>
            </div>
            
            <div className="story-text absolute left-0 w-full md:pr-12 opacity-0">
              <span className="text-[#B5652D] font-medium tracking-widest text-sm uppercase mb-4 block">02 / The Craft</span>
              <h2 className="font-heading text-4xl md:text-5xl mb-6">Built to endure.</h2>
              <p className="text-[#7C8265] text-lg leading-relaxed max-w-md">
                Our artisans combine traditional joinery with modern precision. We don't just build furniture; we create heirlooms designed to outlast passing trends.
              </p>
            </div>

            <div className="story-text absolute left-0 w-full md:pr-12 opacity-0">
              <span className="text-[#B5652D] font-medium tracking-widest text-sm uppercase mb-4 block">03 / The Home</span>
              <h2 className="font-heading text-4xl md:text-5xl mb-6">Quiet luxury for everyday.</h2>
              <p className="text-[#7C8265] text-lg leading-relaxed max-w-md">
                The result is furniture that doesn't demand attention, but naturally anchors a room. Spaces that feel collected, curated, and undeniably yours.
              </p>
            </div>
          </div>

          {/* Right: Images */}
          <div ref={imageContainerRef} className="hidden md:block w-1/2 h-full relative rounded-xl overflow-hidden">
            {STORY_IMAGES.map((src, i) => (
              <div 
                key={i} 
                className={`story-image absolute inset-0 ${i === 0 ? "z-10" : "z-20 opacity-0"}`}
              >
                <Image 
                  src={src} 
                  alt={`Story chapter ${i + 1}`}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

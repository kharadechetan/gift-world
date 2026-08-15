"use client";

import Image from "next/image";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { PinnedStory } from "@/components/sections/PinnedStory";

export default function AboutPage() {
  return (
    <div className="bg-[#F7F3EE]">
      <section className="relative h-[70vh] w-full overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop"
          alt="Our Workshop"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <RevealOnScroll direction="up">
            <h1 className="font-heading text-5xl md:text-7xl text-[#F7F3EE] mb-6">Our Story</h1>
            <p className="text-[#F7F3EE]/90 text-lg md:text-xl max-w-2xl font-medium tracking-wide">
              Creating heirlooms for the modern home since 2014.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 md:px-12 max-w-5xl mx-auto text-center">
        <RevealOnScroll>
          <span className="text-[#B5652D] font-medium tracking-widest text-sm uppercase mb-6 block">Philosophy</span>
          <h2 className="font-heading text-3xl md:text-5xl leading-tight mb-8">
            We believe that a well-designed home is the foundation of a well-lived life.
          </h2>
          <p className="text-[#7C8265] text-lg leading-relaxed max-w-3xl mx-auto">
            Nova & Oak was founded on a simple principle: furniture should be quietly beautiful, exceptionally made, and designed to last generations. We reject the disposable culture of modern homewares in favor of timeless silhouettes and uncompromising craftsmanship.
          </p>
        </RevealOnScroll>
      </section>

      {/* Reusing the pinned story from homepage for the craftsmanship process */}
      <PinnedStory />

      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 md:gap-24 items-center mb-24">
          <div className="w-full md:w-1/2">
            <RevealOnScroll direction="right">
              <div className="relative aspect-square md:aspect-[4/5] w-full rounded-md overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1628107077651-7f893e3b3310?q=80&w=1000&auto=format&fit=crop"
                  alt="Design Process"
                  fill
                  className="object-cover"
                />
              </div>
            </RevealOnScroll>
          </div>
          <div className="w-full md:w-1/2">
            <RevealOnScroll direction="left">
              <span className="text-[#B5652D] font-medium tracking-widest text-sm uppercase mb-4 block">Design</span>
              <h2 className="font-heading text-4xl mb-6">The Studio</h2>
              <p className="text-[#7C8265] text-lg leading-relaxed mb-6">
                Every piece begins its life in our Copenhagen studio. Here, our designers sketch, prototype, and refine until the proportions are perfect. We draw inspiration from mid-century modernist principles, paring back the unnecessary to reveal the essential form.
              </p>
            </RevealOnScroll>
          </div>
        </div>

        <div className="flex flex-col md:flex-row-reverse gap-12 md:gap-24 items-center">
          <div className="w-full md:w-1/2">
            <RevealOnScroll direction="left">
              <div className="relative aspect-square md:aspect-[4/5] w-full rounded-md overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1000&auto=format&fit=crop"
                  alt="Sustainability"
                  fill
                  className="object-cover"
                />
              </div>
            </RevealOnScroll>
          </div>
          <div className="w-full md:w-1/2">
            <RevealOnScroll direction="right">
              <span className="text-[#B5652D] font-medium tracking-widest text-sm uppercase mb-4 block">Responsibility</span>
              <h2 className="font-heading text-4xl mb-6">Sustainable by Design</h2>
              <p className="text-[#7C8265] text-lg leading-relaxed mb-6">
                True sustainability means making things that don't need to be replaced. But it also means sourcing responsibly. 100% of our timber is FSC-certified, our fabrics are natural and undyed where possible, and our workshops operate on renewable energy.
              </p>
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </div>
  );
}

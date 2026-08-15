"use client";

import Image from "next/image";
import Link from "next/link";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

export function CategoryBento({ images }: { images: string[] }) {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <RevealOnScroll>
        <div className="flex justify-between items-end mb-12">
          <h2 className="font-heading text-3xl md:text-4xl">Shop by Category</h2>
          <Link href="/shop" className="text-sm font-medium hover:text-[#B5652D] transition-colors border-b border-transparent hover:border-[#B5652D] pb-1">
            View All
          </Link>
        </div>
      </RevealOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
        {/* Large Hero Tile */}
        <RevealOnScroll className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-md" direction="up" delay={0.1}>
          <Link href="/shop?category=living">
            <Image
              src={images[0]}
              alt="Living Room"
              fill
              className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
              unoptimized
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500" />
            <div className="absolute bottom-8 left-8">
              <h3 className="text-[#F7F3EE] font-heading text-2xl mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Living Room</h3>
              <p className="text-[#F7F3EE]/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Sofas, Chairs, Tables</p>
            </div>
          </Link>
        </RevealOnScroll>

        {/* Smaller Tile 1 */}
        <RevealOnScroll className="relative group overflow-hidden rounded-md h-[300px] md:h-auto" direction="up" delay={0.2}>
          <Link href="/shop?category=bedroom">
            <Image
              src={images[1] || images[0]}
              alt="Bedroom"
              fill
              className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
              unoptimized
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500" />
            <div className="absolute bottom-6 left-6">
              <h3 className="text-[#F7F3EE] font-heading text-xl mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Bedroom</h3>
              <p className="text-[#F7F3EE]/80 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Beds, Nightstands</p>
            </div>
          </Link>
        </RevealOnScroll>

        {/* Smaller Tile 2 */}
        <RevealOnScroll className="relative group overflow-hidden rounded-md h-[300px] md:h-auto" direction="up" delay={0.3}>
          <Link href="/shop?category=dining">
            <Image
              src={images[2] || images[0]}
              alt="Dining"
              fill
              className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
              unoptimized
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500" />
            <div className="absolute bottom-6 left-6">
              <h3 className="text-[#F7F3EE] font-heading text-xl mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Dining</h3>
              <p className="text-[#F7F3EE]/80 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Tables, Chairs</p>
            </div>
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}

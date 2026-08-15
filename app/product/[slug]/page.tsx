"use client";

import { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/lib/cart-store";
import { getProductBySlug } from "@/lib/products";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { FeaturedCarousel } from "@/components/sections/FeaturedCarousel";

const RELATED_PRODUCTS = [
  { id: "feat-1", name: "Aura Sofa", price: 3499, image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1000&auto=format&fit=crop" },
  { id: "feat-2", name: "Theo Coffee Table", price: 899, image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=1000&auto=format&fit=crop" },
  { id: "feat-3", name: "Nova Dining Chair", price: 450, image: "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=1000&auto=format&fit=crop" },
  { id: "feat-4", name: "Lumi Pendant", price: 299, image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=1000&auto=format&fit=crop" },
];

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const baseProduct = getProductBySlug(resolvedParams.slug);

  const product = {
    ...baseProduct,
    dimensions: "W: 32\" x D: 34\" x H: 28\" (Seat H: 15\")",
    care: "Dust frequently with a clean, damp, lint-free cloth. Avoid using silicone-based polishes or cleaners.",
    images: [
      baseProduct.image,
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506439160533-333eec061c5a?q=80&w=1200&auto=format&fit=crop",
    ],
    colors: ["Walnut / Sand", "Oak / Cream", "Ebonized / Ash"],
  };

  const [activeImage, setActiveImage] = useState(0);
  const [activeColor, setActiveColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const { addItem } = useCartStore();

  const handleAddToCart = () => {
    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        color: activeColor,
      },
      quantity
    );
  };

  return (
    <div className="bg-[#F7F3EE]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16 flex flex-col lg:flex-row gap-12 lg:gap-24">
        
        {/* Left: Sticky Image Gallery */}
        <div className="w-full lg:w-[60%] flex flex-col-reverse md:flex-row gap-4 lg:sticky lg:top-32 h-max">
          <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto md:max-h-[700px] scrollbar-hide shrink-0">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`relative w-20 h-24 shrink-0 overflow-hidden rounded-sm transition-all duration-300 ${activeImage === idx ? 'ring-1 ring-[#241F1B] ring-offset-2 ring-offset-[#F7F3EE]' : 'opacity-60 hover:opacity-100'}`}
              >
                <Image src={img} alt={`Thumbnail ${idx}`} fill className="object-cover" unoptimized />
              </button>
            ))}
          </div>
          
          <div 
            className={`relative w-full aspect-[4/5] md:aspect-[3/4] bg-white rounded-md overflow-hidden cursor-zoom-in ${isZoomed ? 'cursor-zoom-out' : ''}`}
            onClick={() => setIsZoomed(!isZoomed)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, scale: isZoomed ? 1.5 : 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 w-full h-full"
              >
                <Image 
                  src={product.images[activeImage]} 
                  alt={product.name} 
                  fill 
                  className="object-cover" 
                  priority
                  unoptimized
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="w-full lg:w-[40%] pt-4 lg:pt-12">
          <RevealOnScroll>
            <nav className="text-sm text-[#7C8265] mb-6 flex gap-2">
              <Link href="/" className="hover:text-[#B5652D]">Home</Link>
              <span>/</span>
              <Link href="/shop" className="hover:text-[#B5652D]">Shop</Link>
              <span>/</span>
              <span className="text-[#241F1B] font-medium">{product.name}</span>
            </nav>
            
            <h1 className="font-heading text-4xl md:text-5xl mb-4">{product.name}</h1>
            <p className="text-2xl font-medium mb-8">${product.price.toLocaleString()}</p>
            
            <div className="mb-8">
              <div className="flex justify-between items-end mb-4">
                <span className="text-sm font-semibold uppercase tracking-wider text-[#7C8265]">Finish</span>
                <span className="text-sm font-medium">{activeColor}</span>
              </div>
              <div className="flex gap-4">
                {product.colors.map((color, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveColor(color)}
                    className={`w-12 h-12 rounded-full border-2 transition-all duration-300 ${activeColor === color ? 'border-[#241F1B] p-1' : 'border-transparent'}`}
                  >
                    <div className={`w-full h-full rounded-full ${idx === 0 ? 'bg-[#5c4033]' : idx === 1 ? 'bg-[#d2b48c]' : 'bg-[#2b2b2b]'}`} />
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex gap-4 mb-12">
              <div className="flex items-center border border-[#EADDCD] rounded-none">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-4 hover:bg-[#EADDCD] transition-colors"
                >-</button>
                <span className="w-8 text-center font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-4 hover:bg-[#EADDCD] transition-colors"
                >+</button>
              </div>
              
              <Button 
                onClick={handleAddToCart}
                className="flex-1 h-auto bg-[#241F1B] text-[#F7F3EE] hover:bg-[#B5652D] rounded-none font-medium tracking-wide uppercase text-sm"
              >
                Add to Cart
              </Button>
            </div>
            
            <Accordion defaultValue={["description"]} className="w-full">
              <AccordionItem value="description" className="border-[#EADDCD]">
                <AccordionTrigger className="font-medium text-lg hover:no-underline hover:text-[#B5652D]">Description</AccordionTrigger>
                <AccordionContent className="text-[#7C8265] leading-relaxed text-base">
                  {product.description}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="dimensions" className="border-[#EADDCD]">
                <AccordionTrigger className="font-medium text-lg hover:no-underline hover:text-[#B5652D]">Dimensions</AccordionTrigger>
                <AccordionContent className="text-[#7C8265] leading-relaxed text-base">
                  {product.dimensions}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="care" className="border-[#EADDCD]">
                <AccordionTrigger className="font-medium text-lg hover:no-underline hover:text-[#B5652D]">Care Instructions</AccordionTrigger>
                <AccordionContent className="text-[#7C8265] leading-relaxed text-base">
                  {product.care}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="delivery" className="border-[#EADDCD]">
                <AccordionTrigger className="font-medium text-lg hover:no-underline hover:text-[#B5652D]">Delivery & Returns</AccordionTrigger>
                <AccordionContent className="text-[#7C8265] leading-relaxed text-base">
                  Free white-glove delivery on orders over $2,000. 30-day return policy for a full refund minus return shipping costs. Custom pieces are non-refundable.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </RevealOnScroll>
        </div>
      </div>
      
      {/* Related Products */}
      <div className="border-t border-[#EADDCD] mt-12">
        <FeaturedCarousel products={RELATED_PRODUCTS} />
      </div>
    </div>
  );
}

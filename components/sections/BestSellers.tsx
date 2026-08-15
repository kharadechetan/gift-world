"use client";

import Image from "next/image";
import Link from "next/link";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { ShoppingBag, Eye } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

export function BestSellers({ products }: { products: Product[] }) {
  const { addItem } = useCartStore();

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto bg-[#F7F3EE]">
      <RevealOnScroll>
        <div className="flex justify-between items-end mb-12">
          <h2 className="font-heading text-3xl md:text-4xl">Best Sellers</h2>
          <Link href="/shop" className="text-sm font-medium hover:text-[#B5652D] transition-colors border-b border-transparent hover:border-[#B5652D] pb-1">
            Shop All
          </Link>
        </div>
      </RevealOnScroll>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {products.map((product, index) => (
          <RevealOnScroll key={product.id} delay={index * 0.1}>
            <div className="group">
              <div className="relative aspect-[4/5] bg-white rounded-md overflow-hidden mb-4">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
                  unoptimized
                />
                
                {/* Hover overlay actions */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 gap-2">
                  <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100 flex gap-2">
                    <Button 
                      className="flex-1 bg-white text-[#241F1B] hover:bg-[#B5652D] hover:text-white"
                      onClick={(e) => {
                        e.preventDefault();
                        addItem(product);
                      }}
                    >
                      <ShoppingBag className="w-4 h-4 mr-2" /> Add
                    </Button>
                    
                    <Dialog>
                      <DialogTrigger render={<Button variant="secondary" className="bg-white text-[#241F1B] hover:bg-[#EADDCD] px-3" />}>
                        <Eye className="w-4 h-4" />
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden bg-[#F7F3EE] border-[#EADDCD]">
                        <div className="flex flex-col md:flex-row">
                          <div className="relative w-full md:w-1/2 h-[300px] md:h-[400px]">
                            <Image src={product.image} alt={product.name} fill className="object-cover" unoptimized />
                          </div>
                          <div className="p-8 w-full md:w-1/2 flex flex-col justify-center">
                            <DialogHeader>
                              <DialogTitle className="font-heading text-2xl mb-2">{product.name}</DialogTitle>
                            </DialogHeader>
                            <p className="text-xl font-medium mb-6">${product.price.toLocaleString()}</p>
                            <p className="text-[#7C8265] text-sm mb-8 leading-relaxed">
                              Crafted from sustainable materials with uncompromising attention to detail. This piece adds quiet sophistication to any space.
                            </p>
                            <div className="mt-auto flex flex-col gap-3">
                              <Button 
                                className="w-full bg-[#241F1B] text-white hover:bg-[#B5652D] h-12 rounded-none"
                                onClick={() => addItem(product)}
                              >
                                Add to Cart
                              </Button>
                              <Link href={`/product/${product.id}`} className="text-center text-sm font-medium border-b border-[#241F1B] pb-1 w-max mx-auto hover:text-[#B5652D] hover:border-[#B5652D] transition-colors">
                                View Full Details
                              </Link>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </div>
              
              <Link href={`/product/${product.id}`} className="block">
                <h3 className="font-medium text-lg group-hover:text-[#B5652D] transition-colors">{product.name}</h3>
                <p className="text-[#7C8265] mt-1">${product.price.toLocaleString()}</p>
              </Link>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}

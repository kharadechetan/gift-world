"use client";

import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useCartStore } from "@/lib/cart-store";
import { ShoppingBag, SlidersHorizontal, X } from "lucide-react";

import { PRODUCTS } from "@/lib/products";

const CATEGORIES = ["All", "Living Room", "Bedroom", "Dining", "Lighting", "Outdoor"];
const MATERIALS = ["All", "Oak", "Walnut", "Bouclé", "Brass", "Linen", "Travertine"];

function ShopContent() {
  const searchParams = useSearchParams();
  const initCategory = searchParams.get("category");
  
  const [activeCategory, setActiveCategory] = useState(
    initCategory ? CATEGORIES.find(c => c.toLowerCase().includes(initCategory.toLowerCase())) || "All" : "All"
  );
  const [activeMaterial, setActiveMaterial] = useState("All");
  const [isLoading, setIsLoading] = useState(true);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const { addItem } = useCartStore();

  useEffect(() => {
    // Simulate loading
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [activeCategory, activeMaterial]);

  const filteredProducts = PRODUCTS.filter(p => {
    const matchCategory = activeCategory === "All" || p.category.toLowerCase() === activeCategory.toLowerCase().replace(" room", "");
    const matchMaterial = activeMaterial === "All" || p.material.toLowerCase() === activeMaterial.toLowerCase().replace("é", "e");
    return matchCategory && matchMaterial;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-24">
      <div className="flex justify-between items-end mb-12">
        <h1 className="font-heading text-4xl md:text-5xl">The Collection</h1>
        <button 
          className="md:hidden flex items-center gap-2 text-sm font-medium border border-[#EADDCD] px-4 py-2 rounded-md"
          onClick={() => setIsMobileFiltersOpen(true)}
        >
          <SlidersHorizontal className="w-4 h-4" /> Filters
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <div 
          data-lenis-prevent
          className={`
          fixed inset-0 z-50 bg-[#F7F3EE] p-6 overflow-y-auto transition-transform duration-300 md:relative md:inset-auto md:bg-transparent md:p-0 md:w-64 md:shrink-0 md:translate-x-0
          ${isMobileFiltersOpen ? "translate-x-0" : "-translate-x-full"}
        `}>
          <div className="flex justify-between items-center md:hidden mb-8">
            <h2 className="font-heading text-2xl">Filters</h2>
            <button onClick={() => setIsMobileFiltersOpen(false)}><X className="w-6 h-6" /></button>
          </div>

          <div className="space-y-12 md:sticky md:top-32 md:max-h-[calc(100vh-8rem)] md:overflow-y-auto scrollbar-hide" data-lenis-prevent>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-[#7C8265]">Category</h3>
              <ul className="space-y-3">
                {CATEGORIES.map(category => (
                  <li key={category}>
                    <button 
                      onClick={() => setActiveCategory(category)}
                      className={`text-sm transition-colors hover:text-[#B5652D] ${activeCategory === category ? "text-[#241F1B] font-medium" : "text-[#7C8265]"}`}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-[#7C8265]">Material</h3>
              <ul className="space-y-3">
                {MATERIALS.map(material => (
                  <li key={material}>
                    <button 
                      onClick={() => setActiveMaterial(material)}
                      className={`text-sm transition-colors hover:text-[#B5652D] ${activeMaterial === material ? "text-[#241F1B] font-medium" : "text-[#7C8265]"}`}
                    >
                      {material}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <button 
              className="w-full md:hidden bg-[#241F1B] text-[#F7F3EE] py-3 font-medium mt-8"
              onClick={() => setIsMobileFiltersOpen(false)}
            >
              Apply Filters
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6 text-sm text-[#7C8265]">
            <span>{filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}</span>
            <select className="bg-transparent border-none outline-none cursor-pointer focus:ring-0 text-[#241F1B] font-medium">
              <option>Sort by: Featured</option>
              <option>Sort by: Price (Low to High)</option>
              <option>Sort by: Price (High to Low)</option>
            </select>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[4/5] bg-[#EADDCD] rounded-md mb-4" />
                  <div className="h-4 bg-[#EADDCD] rounded w-3/4 mb-2" />
                  <div className="h-4 bg-[#EADDCD] rounded w-1/4" />
                </div>
              ))}
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              <AnimatePresence>
                {filteredProducts.map((product) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={product.id}
                    className="group"
                  >
                    <Link href={`/product/${product.id}`} className="block relative aspect-[4/5] bg-white rounded-md overflow-hidden mb-4">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        unoptimized
                      />
                      
                      <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          addItem(product);
                        }}
                        className="absolute bottom-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#B5652D] hover:text-white"
                        aria-label={`Add ${product.name} to cart`}
                      >
                        <ShoppingBag className="w-5 h-5" />
                      </button>
                    </Link>
                    
                    <Link href={`/product/${product.id}`} className="block">
                      <h3 className="font-medium text-lg group-hover:text-[#B5652D] transition-colors">{product.name}</h3>
                      <p className="text-[#7C8265] mt-1">${product.price.toLocaleString()}</p>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {filteredProducts.length === 0 && (
                <div className="col-span-full py-24 text-center">
                  <h3 className="font-heading text-2xl mb-2">No products found</h3>
                  <p className="text-[#7C8265]">Try adjusting your filters to find what you're looking for.</p>
                  <button 
                    onClick={() => { setActiveCategory("All"); setActiveMaterial("All"); }}
                    className="mt-6 border-b border-[#241F1B] pb-1 font-medium hover:text-[#B5652D] hover:border-[#B5652D] transition-colors"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F3EE]" />}>
      <ShopContent />
    </Suspense>
  );
}

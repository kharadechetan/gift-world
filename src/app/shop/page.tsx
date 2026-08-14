"use client";

import { useState } from "react";
import { Filter, SlidersHorizontal, LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

import { products, categories } from "@/lib/dummy-data";
import { ProductCard } from "@/components/ProductCard";

export default function ShopPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const FilterSidebar = () => (
    <div className="space-y-8">
      {/* Categories Filter */}
      <div>
        <h3 className="font-heading font-semibold text-lg mb-4">Categories</h3>
        <div className="space-y-3">
          {categories.map((c) => (
            <div key={c.id} className="flex items-center space-x-2">
              <Checkbox id={`cat-${c.id}`} />
              <label htmlFor={`cat-${c.id}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer">
                {c.name} <span className="text-muted-foreground font-normal">({c.items})</span>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div>
        <h3 className="font-heading font-semibold text-lg mb-4">Price Range</h3>
        <Slider defaultValue={[1000]} max={5000} step={100} className="mb-6" />
        <div className="flex items-center justify-between">
          <div className="border rounded-md px-3 py-1 text-sm bg-muted/50">₹0</div>
          <span className="text-muted-foreground">-</span>
          <div className="border rounded-md px-3 py-1 text-sm bg-muted/50">₹5000+</div>
        </div>
      </div>

      {/* Rating Filter */}
      <div>
        <h3 className="font-heading font-semibold text-lg mb-4">Rating</h3>
        <div className="space-y-3">
          {[4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center space-x-2">
              <Checkbox id={`rating-${rating}`} />
              <label htmlFor={`rating-${rating}`} className="text-sm font-medium leading-none cursor-pointer flex items-center gap-1">
                {rating} Stars & Up
              </label>
            </div>
          ))}
        </div>
      </div>
      
      <Button className="w-full">Apply Filters</Button>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="font-heading text-3xl md:text-4xl font-bold mb-2">Shop All Gifts</h1>
        <p className="text-muted-foreground">Discover the perfect gift from our curated collection.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <FilterSidebar />
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6 pb-4 border-b">
            <div className="flex items-center gap-2">
              {/* Mobile Filter Trigger */}
              <Sheet>
                <SheetTrigger render={<Button variant="outline" size="sm" className="lg:hidden flex items-center gap-2" />}>
                  <Filter className="h-4 w-4" /> Filters
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] overflow-y-auto">
                  <SheetHeader className="mb-6">
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <FilterSidebar />
                </SheetContent>
              </Sheet>
              
              <p className="text-sm text-muted-foreground hidden sm:block">Showing 1–12 of {products.length} results</p>
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground whitespace-nowrap">Sort by:</span>
                {/* Fallback to simple select since we didn't fully implement Select component parts */}
                <select className="text-sm border rounded-md px-3 py-1.5 bg-background focus:outline-none focus:ring-2 focus:ring-primary/20">
                  <option>Popularity</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest Arrivals</option>
                </select>
              </div>

              <div className="hidden sm:flex border rounded-md bg-muted/30 p-1">
                <Button 
                  variant={viewMode === "grid" ? "secondary" : "ghost"} 
                  size="icon" 
                  className="h-7 w-7 rounded-sm"
                  onClick={() => setViewMode("grid")}
                >
                  <LayoutGrid className="h-4 w-4" />
                </Button>
                <Button 
                  variant={viewMode === "list" ? "secondary" : "ghost"} 
                  size="icon" 
                  className="h-7 w-7 rounded-sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className={
            viewMode === "grid" 
              ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6" 
              : "grid grid-cols-1 gap-6"
          }>
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-12 flex justify-center">
            <div className="flex gap-2">
              <Button variant="outline" size="icon" disabled>&lt;</Button>
              <Button variant="default" size="icon">1</Button>
              <Button variant="outline" size="icon">2</Button>
              <Button variant="outline" size="icon">3</Button>
              <Button variant="outline" size="icon">&gt;</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

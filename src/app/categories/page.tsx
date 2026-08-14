"use client";

import { categories } from "@/lib/dummy-data";
import { CategoryCard } from "@/components/CategoryCard";

export default function CategoriesPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      {/* Page Header */}
      <div className="mb-10 text-center">
        <h1 className="font-heading text-3xl md:text-5xl font-bold mb-4">Shop by Category</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore our wide range of gifting categories to find exactly what you're looking for. 
          From birthdays to anniversaries, we have it all.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((category) => (
          <CategoryCard key={category.id} {...category} />
        ))}
      </div>
    </div>
  );
}


"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";
import { useState } from "react";

export default function ProductsPage() {
  const categories = ["الكل", ...new Set(products.map((p) => p.category))];
  const [activeCategory, setActiveCategory] = useState("الكل");

  const filteredProducts = activeCategory === "الكل" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="container py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">كتالوج المنتجات</h1>
        <p className="text-muted-foreground">
          تصفح جميع منتجاتنا المتاحة للبيع بالجملة.
        </p>
      </div>

      <div className="flex flex-col gap-6 mb-8">
        <div className="flex items-center justify-center flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>
        <div className="flex justify-end w-full">
            <Select dir="rtl">
                <SelectTrigger className="w-full md:w-[220px]">
                    <SelectValue placeholder="ترتيب حسب" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="popularity">الأكثر شهرة</SelectItem>
                    <SelectItem value="price-asc">السعر: من الأقل إلى الأعلى</SelectItem>
                    <SelectItem value="price-desc">السعر: من الأعلى إلى الأقل</SelectItem>
                    <SelectItem value="newest">الأحدث</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

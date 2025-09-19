"use client";

import Image from "next/image";
import { notFound } from "next/navigation";
import { useState } from "react";
import { Star, Minus, Plus, ShoppingCart, ShieldCheck, Truck } from "lucide-react";

import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/cart-context";
import { ProductCard } from "@/components/product-card";

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }
  
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleQuantityChange = (amount: number) => {
    setQuantity((prev) => Math.max(1, prev + amount));
  };

  return (
    <div className="container py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div>
          <div className="aspect-square relative rounded-lg overflow-hidden border">
            <Image
              src={product.images[0].url}
              alt={product.images[0].alt}
              fill
              className="object-cover"
              data-ai-hint={product.images[0].hint}
            />
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-sm font-medium text-primary">{product.category}</p>
          <h1 className="text-3xl lg:text-4xl font-bold">{product.name}</h1>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">({product.reviews} مراجعة)</span>
          </div>
          <p className="text-3xl font-bold text-primary">{product.price} <span className="text-lg">د.م.</span></p>
          <p className="text-muted-foreground leading-relaxed">{product.longDescription}</p>
          <Separator />
          <div className="flex items-center gap-4">
            <div className="flex items-center border rounded-md">
              <Button variant="ghost" size="icon" onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-12 text-center text-lg font-semibold">{quantity}</span>
              <Button variant="ghost" size="icon" onClick={() => handleQuantityChange(1)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Button size="lg" className="flex-grow" onClick={() => addToCart(product, quantity)}>
              <ShoppingCart className="h-5 w-5 ml-2" />
              أضف إلى السلة
            </Button>
          </div>
          <Separator />
          <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-green-600"/>
                <p><span className="font-semibold">جودة مضمونة:</span> منتجات أصلية وعالية الجودة.</p>
              </div>
               <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-blue-600"/>
                <p><span className="font-semibold">توصيل سريع:</span> لجميع أنحاء المغرب.</p>
              </div>
          </div>
        </div>
      </div>
      
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6">منتجات ذات صلة</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map(p => <ProductCard key={p.id} product={p}/>)}
        </div>
      </div>
    </div>
  );
}
